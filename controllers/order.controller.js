const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createOrder = async (req, res) => {
  try {
    const order = req.body;
    const db = getDB();
    const result = await db.collection("order").insertOne({ ...order, status: "pending" });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating order", error: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("order").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders", error: error.message });
  }
};

const updateOrder = async (req, res) => {
  try {
    const id = req.params.id;
    const order0 = req.body;
    const updateDate = new Date();
    const order = { ...order0, updateDate };
    const db = getDB();
    const result = await db.collection("order").updateOne({ _id: new ObjectId(id) }, { $set: order });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating order", error: error.message });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("order").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting order", error: error.message });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrder,
  deleteOrder,
};
