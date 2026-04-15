const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createVideo = async (req, res) => {
  try {
    const video = req.body;
    const db = getDB();
    const result = await db.collection("video").insertOne(video);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating video", error: error.message });
  }
};

const getVideos = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("video").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching videos", error: error.message });
  }
};

const updateVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const video = req.body;
    const db = getDB();
    const result = await db.collection("video").updateOne({ _id: new ObjectId(id) }, { $set: video });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating video", error: error.message });
  }
};

const createCookiesVideo = async (req, res) => {
  try {
    const cookiesVideo = req.body;
    const db = getDB();
    const result = await db.collection("cookies-video").insertOne(cookiesVideo);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating cookies video", error: error.message });
  }
};

const getCookiesVideos = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("cookies-video").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching cookies videos", error: error.message });
  }
};

const updateCookiesVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const cookiesVideo = req.body;
    const db = getDB();
    const result = await db.collection("cookies-video").updateOne({ _id: new ObjectId(id) }, { $set: cookiesVideo });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating cookies video", error: error.message });
  }
};

const deleteCookiesVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("cookies-video").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting cookies video", error: error.message });
  }
};

const createManageCookieVideo = async (req, res) => {
  try {
    const video = req.body;
    const db = getDB();
    const result = await db.collection("manage-cookie-video").insertOne(video);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating manage cookie video", error: error.message });
  }
};

const getManageCookieVideos = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("manage-cookie-video").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching manage cookie videos", error: error.message });
  }
};

const updateManageCookieVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const video = req.body;
    const db = getDB();
    const result = await db.collection("manage-cookie-video").updateOne({ _id: new ObjectId(id) }, { $set: video });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating manage cookie video", error: error.message });
  }
};

const deleteManageCookieVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("manage-cookie-video").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting manage cookie video", error: error.message });
  }
};

const createManageLoginVideo = async (req, res) => {
  try {
    const video = req.body;
    const db = getDB();
    const result = await db.collection("manage-login-video").insertOne(video);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating manage login video", error: error.message });
  }
};

const getManageLoginVideos = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("manage-login-video").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching manage login videos", error: error.message });
  }
};

const updateManageLoginVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const video = req.body;
    const db = getDB();
    const result = await db.collection("manage-login-video").updateOne({ _id: new ObjectId(id) }, { $set: video });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating manage login video", error: error.message });
  }
};

const deleteManageLoginVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("manage-login-video").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting manage login video", error: error.message });
  }
};

const deleteVideo = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("video").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting video", error: error.message });
  }
};

module.exports = {
  createVideo,
  getVideos,
  updateVideo,
  deleteVideo,
  createCookiesVideo,
  getCookiesVideos,
  updateCookiesVideo,
  deleteCookiesVideo,
  createManageCookieVideo,
  getManageCookieVideos,
  updateManageCookieVideo,
  deleteManageCookieVideo,
  createManageLoginVideo,
  getManageLoginVideos,
  updateManageLoginVideo,
  deleteManageLoginVideo,
};
