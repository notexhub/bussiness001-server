const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const createCoupon = async (req, res) => {
  try {
    const coupon = req.body;
    const db = getDB();
    const result = await db.collection("coupon").insertOne(coupon);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error creating coupon", error: error.message });
  }
};

const getCoupons = async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("coupon").find().sort({ _id: -1 }).toArray();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching coupons", error: error.message });
  }
};

const updateCoupon = async (req, res) => {
  try {
    const id = req.params.id;
    const coupon = req.body;
    const db = getDB();
    const result = await db.collection("coupon").updateOne({ _id: new ObjectId(id) }, { $set: coupon });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error updating coupon", error: error.message });
  }
};

const deleteCoupon = async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection("coupon").deleteOne({ _id: new ObjectId(id) });
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error deleting coupon", error: error.message });
  }
};

module.exports = {
  createCoupon,
  getCoupons,
  updateCoupon,
  deleteCoupon,
};
