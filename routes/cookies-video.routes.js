const express = require("express");
const { createCookiesVideo, getCookiesVideos, updateCookiesVideo, deleteCookiesVideo } = require("../controllers/video.controller");

const router = express.Router();

router.post("/", createCookiesVideo);
router.get("/", getCookiesVideos);
router.patch("/:id", updateCookiesVideo);
router.delete("/:id", deleteCookiesVideo);

module.exports = router;
