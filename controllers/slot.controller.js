const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const toId = (id) => {
  if (!id) return null;
  try {
    return typeof id === "string" ? new ObjectId(id) : id;
  } catch (e) {
    return null;
  }
};

const acquireSlot = async (req, res) => {
  try {
    const { platformId } = req.body;
    if (!req.user) return res.status(401).json({ message: "Auth failed" });

    const userId = req.user.id || req.user._id; 
    const db = getDB();
    const pId = toId(platformId);
    const uId = toId(userId);

    const platform = await db.collection("add_cockies_platform").findOne({ _id: pId });
    if (!platform) return res.status(404).json({ message: "Platform not found" });

    // ১. শুধুমাত্র ইন-অ্যাক্টিভ স্লট খুঁজুন (কোনো টাইম চেক নেই)
    let slot = await db.collection("slots").findOne({
      platformId: pId,
      isActive: false
    });

    if (!slot) {
      // ২. নতুন স্লট তৈরি করার আগে লিমিট চেক করুন
      const currentActiveCount = await db.collection("slots").countDocuments({
        platformId: pId,
        isActive: true
      });

      if (currentActiveCount < Number(platform.p_slot || 3)) {
        const newSlot = {
          platformId: pId,
          userId: uId,
          isActive: true,
          lastHeartbeat: new Date(),
          domain: platform.domain || "",
          platformName: platform.p_name || platform.name
        };
        const result = await db.collection("slots").insertOne(newSlot);
        slot = { ...newSlot, _id: result.insertedId };
      } else {
        return res.status(429).json({ message: "All slots are busy." });
      }
    } else {
      // ৩. খুঁজে পাওয়া ইন-অ্যাক্টিভ স্লটটিকে অ্যাক্টিভ করুন
      await db.collection("slots").updateOne(
        { _id: slot._id },
        { $set: { userId: uId, isActive: true, lastHeartbeat: new Date() } }
      );
    }

    // কুকি সংগ্রহের লজিক (আগের মতোই)
    const cookieDoc = await db.collection("platform_cookies")
      .find({ platformId: pId, isValid: true })
      .sort({ createdAt: -1 }).limit(1).toArray();
    
    let finalCookies = (cookieDoc.length > 0) ? cookieDoc[0].cookies : 
                     (typeof platform.p_value === 'string' ? JSON.parse(platform.p_value) : platform.p_value);

    // ৪. বর্তমানে কতজন অ্যাক্টিভ আছে তা কাউন্ট করুন
    const activeSlots = await db.collection("slots").countDocuments({
      platformId: pId,
      isActive: true
    });

    const token = req.cookies.token || (req.headers.authorization?.split(" ")[1]);

    res.json({
      slotId: slot._id.toString(),
      domain: platform.domain || "",
      redirect: platform.p_link || `https://${platform.domain}`,
      cookies: finalCookies,
      activeSlots,
      p_slot: platform.p_slot || 3,
      token
    });

  } catch (error) {
    res.status(500).json({ message: "Error acquiring slot" });
  }
};
const checkSlotStatus = async (req, res) => {
  try {
    const { slotId } = req.params;
    const db = getDB();
    const slot = await db.collection("slots").findOne({ _id: new ObjectId(slotId) });

    if (!slot) {
      return res.status(404).json({ isActive: false, error: "Slot not found" });
    }

    res.json({
      isActive: slot.isActive,
      domain: slot.domain,
      slotId: slot._id,
      platformId: slot.platformName || ""
    });
  } catch (error) {
    res.status(500).json({ isActive: false, error: error.message });
  }
};

const getLatestCookies = async (req, res) => {
  try {
    const { platform: platformName } = req.query;
    const db = getDB();

    const platform = await db.collection("add_cockies_platform").findOne({
      $or: [{ platformName: platformName }, { name: platformName }]
    });

    if (!platform) return res.status(404).json({ error: "Platform not found" });

    const cookieDoc = await db.collection("platform_cookies")
      .find({ platformId: platform._id, isValid: true })
      .sort({ createdAt: -1 })
      .limit(1)
      .toArray();

    if (cookieDoc.length === 0) return res.status(404).json({ error: "No cookies found" });

    res.json({
      domain: platform.domain,
      redirect: platform.redirectUrl || `https://${platform.domain}`,
      cookies: cookieDoc[0].cookies
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateHeartbeat = async (req, res) => {
  try {
    const { slotId } = req.params;
    const db = getDB();
    const sId = toId(slotId);
    if (!sId) return res.status(400).json({ message: "Invalid slot ID" });

    await db.collection("slots").updateOne(
      { _id: sId },
      { $set: { lastHeartbeat: new Date(), isActive: true } }
    );
    console.log(`[Slot] Heartbeat received for slot: ${slotId}`);
    res.json({ success: true, status: "active" });
  } catch (error) {
    res.status(500).json({ message: "Heartbeat failed", error: error.message });
  }
};

const releaseSlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const db = getDB();

    console.log("slotId", slotId)
    
    const sId = toId(slotId);
    if (!sId) return res.status(400).json({ message: "Invalid slot ID" });

    const slot = await db.collection("slots").findOne({ _id: sId });
    if (!slot) return res.status(404).json({ message: "Slot not found" });

    await db.collection("slots").updateOne(
      { _id: slot._id },
      { $set: { isActive: false, userId: null, lastHeartbeat: null } }
    );

    const activeSlots = await db.collection("slots").countDocuments({
      platformId: slot.platformId,
      isActive: true
    });

    console.log(`[Slot] Released slot ${slotId} for platform ${slot.platformName || slot.platformId}. Remaining active: ${activeSlots}`);

    res.json({ message: "Slot released", activeSlots });
  } catch (error) {
    res.status(500).json({ message: "Error releasing slot", error: error.message });
  }
};

const uploadCookiesToPlatform = async (req, res) => {
  try {
    const { platformId, cookies, domain } = req.body;
    const db = getDB();

    await db.collection("platform_cookies").updateMany(
      { platformId: new ObjectId(platformId) },
      { $set: { isValid: false } }
    );

    const result = await db.collection("platform_cookies").insertOne({
      platformId: new ObjectId(platformId),
      cookies: cookies,
      domain: domain,
      isValid: true,
      createdAt: new Date()
    });

    res.json({ message: "Cookies uploaded successfully", result });
  } catch (error) {
    res.status(500).json({ message: "Error uploading cookies", error: error.message });
  }
};

module.exports = {
  acquireSlot,
  checkSlotStatus,
  getLatestCookies,
  updateHeartbeat,
  releaseSlot,
  uploadCookiesToPlatform
};