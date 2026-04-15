const express = require("express");
const { createSettings, getSettings } = require("../controllers/settings.controller");

const router = express.Router();

router.post("/", createSettings);
router.get("/", getSettings);

module.exports = router;
