const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createCategory = async (req, res) => {
  try {
    const category = req.body;
    const db = getDB();
    const result = await db.collection("category").insertOne(category);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating category", error: error.message });
  }
};

const getCategories = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("category").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching categories", error: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const category = req.body;
    const db = getDB();
    const result = await db.collection("category").updateOne({ _id: new ObjectId(id) }, { $set: category });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating category", error: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("category").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting category", error: error.message });
  }
};

module.exports = {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
};
