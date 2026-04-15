const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");
const bcrypt = require("bcrypt");

const createAdmin = async (req, res) => {
  try {
    if (req.user.role !== "superadmin") return res.status(403).json({ message: "Only superadmins can create admins" });

    const { name, email, password, role } = req.body;
    const db = getDB();
    const usersCollection = db.collection("users");
    
    // Default name and password if not provided by the frontend payload
    const adminPassword = password || "123456"; 
    const adminName = name || "Admin";
    const adminRole = role || "admin";

    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const newUser = { name: adminName, email, password: hashedPassword, role: adminRole, createdAt: new Date() };
    const result = await db.collection("admin").insertOne(newUser);
    const user_create = await usersCollection.insertOne({ ...newUser });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating admin", error: error.message });
  }
};

const getAdmins = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("admin").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching admins", error: error.message });
  }
};

const getAdminByEmail = async (req, res) => {
  try {
    const email = req.params.email;
    const db = getDB();
    const result = await db.collection("admin").findOne({ email: email });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching admin", error: error.message });
  }
};

const updateAdmin = async (req, res) => {
  try {
    if (req.user.role !== "superadmin") return res.status(403).json({ message: "Only superadmins can update admins" });

    const id = req.params.id;
    const { name, email, password } = req.body;
    const db = getDB();
    const usersCollection = db.collection("users");
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.collection("admin").updateOne({ _id: new ObjectId(id) }, { $set: { name, email, password: hashedPassword } });
    const user_update = await usersCollection.updateOne({ _id: new ObjectId(id) }, { $set: { name, email, password: hashedPassword } });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating admin", error: error.message });
  }
};

const deleteAdmin = async (req, res) => {
  try {
    if (req.user.role !== "superadmin") return res.status(403).json({ message: "Only superadmins can delete admins" });

    const id = req.params.id;
    const db = getDB();
    const usersCollection = db.collection("users");
    const result = await db.collection("admin").deleteOne({ _id: new ObjectId(id) });
    const user_delete = await usersCollection.deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting admin", error: error.message });
  }
};

module.exports = {
  createAdmin,
  getAdmins,
  getAdminByEmail,
  updateAdmin,
  deleteAdmin,
};
