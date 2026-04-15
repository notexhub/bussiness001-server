const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createPlatform = async (req, res) => {
  try {
    const platform = req.body;
    const db = getDB();
    const result = await db.collection("platform").insertOne(platform);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating platform", error: error.message });
  }
};

const getPlatforms = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("platform").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching platforms", error: error.message });
  }
};

const updatePlatform = async (req, res) => {
  try {
    const id = req.params.id;
    const platform = req.body;
    const db = getDB();
    const result = await db.collection("platform").updateOne({ _id: new ObjectId(id) }, { $set: platform });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating platform", error: error.message });
  }
};

const deletePlatform = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("platform").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting platform", error: error.message });
  }
};

module.exports = {
  createPlatform,
  getPlatforms,
  updatePlatform,
  deletePlatform,
};
