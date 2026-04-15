const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

const JWT_SECRET = process.env.JWT_SECRET || "default_secret";
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const db = getDB();
    const usersCollection = db.collection("users");

    const existingUser = await usersCollection.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { name, email, password: hashedPassword, createdAt: new Date() };
    
    const result = await usersCollection.insertOne(newUser);
    
    const token = jwt.sign({ id: result.insertedId, email }, JWT_SECRET, { expiresIn: "7d" });
    
    res.cookie("token", token, COOKIE_OPTIONS);
    res.status(201).json({ 
      message: "User created successfully", 
      user: { id: result.insertedId, name, email },
      token // Return token for extension usage
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = getDB();
    const usersCollection = db.collection("users");

    const user = await usersCollection.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "7d" });

    res.cookie("token", token, COOKIE_OPTIONS);
    res.status(200).json({ 
      message: "Login successful", 
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
      token // Return token for extension usage
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};



const admin_login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = getDB();
    const adminCollection = db.collection("admin");

    const admin = await adminCollection.findOne({ email });
    if (!admin) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: admin._id, email: admin.email, role: admin.role }, JWT_SECRET, { expiresIn: "7d" });

    res.cookie("token", token, COOKIE_OPTIONS);
    res.status(200).json({ message: "Login successful", admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role }, token });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};


const logout = (req, res) => {
  res.clearCookie("token", COOKIE_OPTIONS);
  res.status(200).json({ message: "Logged out successfully" });
};

const admin_logout = (req, res) => {
  res.clearCookie("token", COOKIE_OPTIONS);
  res.status(200).json({ message: "Logged out successfully" });
};



const getMe = async (req, res) => {
  try {
    const db = getDB();
    const { id, role } = req.user;
    let user;

    if (role === 'admin' || role === 'superadmin') {
      user = await db.collection("admin").findOne({ _id: new ObjectId(id) });
      if (!user) {
        user = await db.collection("users").findOne({ _id: new ObjectId(id) });
      }
    } else {
      user = await db.collection("users").findOne({ _id: new ObjectId(id) });
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const { password: _, ...userInfo } = user;
    // generate token for the user (could reuse existing cookie token)
    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || "default_secret", { expiresIn: "7d" });
    res.json({ ...userInfo, token });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

const admin_getMe = async (req, res) => {
  try {
    const db = getDB();
    const admin = await db.collection("admin").findOne({ _id: new ObjectId(req.user.id) });
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    const { password: _, ...adminInfo } = admin;
    // generate token for admin as well
    const token = jwt.sign({ id: admin._id, email: admin.email, role: admin.role }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ ...adminInfo, token });
  } catch (error) {
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

module.exports = {
  signup,
  login,
  logout,
  admin_login,
  admin_logout,
  getMe,
  admin_getMe,
};
