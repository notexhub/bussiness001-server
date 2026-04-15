const express = require("express");
const { createVideo, getVideos, updateVideo, deleteVideo, createCookiesVideo, getCookiesVideos, updateCookiesVideo, deleteCookiesVideo } = require("../controllers/video.controller");

const router = express.Router();

router.post("/", createVideo);
router.get("/", getVideos);
router.patch("/:id", updateVideo);
router.delete("/:id", deleteVideo);

module.exports = router;
