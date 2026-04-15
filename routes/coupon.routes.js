const express = require("express");
const { createCoupon, getCoupons, updateCoupon, deleteCoupon } = require("../controllers/coupon.controller");

const router = express.Router();

router.post("/", createCoupon);
router.get("/", getCoupons);
router.patch("/:id", updateCoupon);
router.delete("/:id", deleteCoupon);

module.exports = router;
