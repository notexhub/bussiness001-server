require("dotenv").config();
const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/stock_market";

const client = new MongoClient(uri);

let db;

const connectDB = async () => {
  try {
    await client.connect();
    db = client.db("stock_market");
    console.log("Database connected successfully to stock_market");
  } catch (error) {
    console.error("Database connection failed", error);
    process.exit(1);
  }
};

const getDB = () => {
  if (!db) {
    throw new Error("Database not initialized");
  }
  return db;
};

const closeDB = async () => {
  await client.close();
};

module.exports = { connectDB, getDB, closeDB };
