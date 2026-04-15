const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createUser = async (req, res) => {
  try {
    const user = req.body;
    const db = getDB();
    const result = await db.collection("users").insertOne(user);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("users").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

const getUserByEmail = async (req, res) => {
  try {
    const email = req.params.email;
    const db = getDB();
    const result = await db.collection("users").findOne({ email: email });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("users").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting user", error: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;
    const db = getDB();
    const result = await db.collection("users").updateOne({ _id: new ObjectId(id) }, { $set: { name } });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating user", error: error.message });
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserByEmail,
  deleteUser,
  updateUser,
};
