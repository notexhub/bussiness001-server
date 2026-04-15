const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createCopyBtn = async (req, res) => {
  try {
    const copyBtn = req.body;
    const db = getDB();
    const result = await db.collection("copy-btn").insertOne(copyBtn);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating copy button config", error: error.message });
  }
};

const getCopyBtns = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("copy-btn").find().sort({ _id: -1 }).toArray();
    res.json(result.length > 0 ? result[0] : null);
  } catch (error) {
    res.status(500).json({ message: "Error fetching copy button config", error: error.message });
  }
};

const createQuickLink = async (req, res) => {
  try {
    const quickLinks = req.body;
    const db = getDB();
    const result = await db.collection("quick-links").insertOne(quickLinks);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating quick links", error: error.message });
  }
};

const getQuickLinks = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("quick-links").find().sort({ _id: -1 }).toArray();
    res.json(result.length > 0 ? result[0] : null);
  } catch (error) {
    res.status(500).json({ message: "Error fetching quick links", error: error.message });
  }
};

const createAddCookiesPlatform = async (req, res) => {
  try {
    const add_cockies_platform = req.body;
    const db = getDB();
    const result = await db.collection("add_cockies_platform").insertOne(add_cockies_platform);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating cookies platform", error: error.message });
  }
};

const getAddCookiesPlatforms = async (req, res) => {
    try {
        const db = getDB();
        const platforms = await db.collection("add_cockies_platform").find().sort({ _id: -1 }).toArray();

        const platformWithSlots = await Promise.all(platforms.map(async (p) => {
            const activeSlots = await db.collection("slots").countDocuments({
                platformId: p._id,
                isActive: true 
            });
            return { ...p, activeSlots };
        }));

        res.json(platformWithSlots);
    } catch (error) {
        res.status(500).json({ message: "Error", error: error.message });
    }
};

const updateAddCookiesPlatform = async (req, res) => {
  try {
    const id = req.params.id;
    const add_cockies_platform = req.body;
    const db = getDB();
    const result = await db.collection("add_cockies_platform").updateOne({ _id: new ObjectId(id) }, { $set: add_cockies_platform });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating cookies platform", error: error.message });
  }
};

const deleteAddCookiesPlatform = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("add_cockies_platform").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting cookies platform", error: error.message });
  }
};

const createMessage = async (req, res) => {
  try {
    const message = req.body;
    const db = getDB();
    const result = await db.collection("message").insertOne(message);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating message", error: error.message });
  }
};

const getMessages = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("message").find().sort({ _id: -1 }).toArray();
    res.json(result.length > 0 ? result[0] : null);
  } catch (error) {
    res.status(500).json({ message: "Error fetching messages", error: error.message });
  }
};

module.exports = {
  createCopyBtn,
  getCopyBtns,
  createQuickLink,
  getQuickLinks,
  createAddCookiesPlatform,
  getAddCookiesPlatforms,
  updateAddCookiesPlatform,
  deleteAddCookiesPlatform,
  createMessage,
  getMessages,
};
