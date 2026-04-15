const express = require("express");
const { createSubscription, getSubscriptions, updateSubscription, deleteSubscription } = require("../controllers/subscription.controller");

const router = express.Router();

router.post("/", createSubscription);
router.get("/", getSubscriptions);
router.patch("/:id", updateSubscription);
router.delete("/:id", deleteSubscription);

module.exports = router;
