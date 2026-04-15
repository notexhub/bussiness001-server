const express = require("express");
const { createOrder, getOrders, updateOrder, deleteOrder } = require("../controllers/order.controller");

const router = express.Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.patch("/:id", updateOrder);
router.delete("/:id", deleteOrder);

module.exports = router;
