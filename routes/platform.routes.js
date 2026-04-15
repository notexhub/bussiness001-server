const express = require("express");
const { createPlatform, getPlatforms, updatePlatform, deletePlatform } = require("../controllers/platform.controller");

const router = express.Router();

router.post("/", createPlatform);
router.get("/", getPlatforms);
router.patch("/:id", updatePlatform);
router.delete("/:id", deletePlatform);

module.exports = router;
