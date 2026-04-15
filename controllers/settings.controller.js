const { getDB } = require("../config/db");

const createSettings = async (req, res) => {
  try {
    const settings = req.body;
    const db = getDB();
    const result = await db.collection("settings").insertOne(settings);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating settings", error: error.message });
  }
};

const getSettings = async (req, res) => {
  try {
    const db = getDB();
    const result0 = await db.collection("settings").find().sort({ _id: -1 }).toArray();
    const result = result0[0];
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching settings", error: error.message });
  }
};

module.exports = {
  createSettings,
  getSettings,
};
