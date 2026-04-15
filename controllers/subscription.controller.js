const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createSubscription = async (req, res) => {
  try {
    const subscription = req.body;
    const db = getDB();
    const result = await db.collection("subscription").insertOne(subscription);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating subscription", error: error.message });
  }
};

const getSubscriptions = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("subscription").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching subscriptions", error: error.message });
  }
};

const updateSubscription = async (req, res) => {
  try {
    const id = req.params.id;
    const subscription = req.body;
    const db = getDB();
    const result = await db.collection("subscription").updateOne({ _id: new ObjectId(id) }, { $set: subscription });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating subscription", error: error.message });
  }
};

const deleteSubscription = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("subscription").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting subscription", error: error.message });
  }
};

module.exports = {
  createSubscription,
  getSubscriptions,
  updateSubscription,
  deleteSubscription,
};
