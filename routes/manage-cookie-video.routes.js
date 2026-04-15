const express = require("express");
const { createManageCookieVideo, getManageCookieVideos, updateManageCookieVideo, deleteManageCookieVideo } = require("../controllers/video.controller");

const router = express.Router();

router.post("/", createManageCookieVideo);
router.get("/", getManageCookieVideos);
router.patch("/:id", updateManageCookieVideo);
router.delete("/:id", deleteManageCookieVideo);

module.exports = router;
