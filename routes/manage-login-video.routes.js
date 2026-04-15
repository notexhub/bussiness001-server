const express = require("express");
const { createManageLoginVideo, getManageLoginVideos, updateManageLoginVideo, deleteManageLoginVideo } = require("../controllers/video.controller");

const router = express.Router();

router.post("/", createManageLoginVideo);
router.get("/", getManageLoginVideos);
router.patch("/:id", updateManageLoginVideo);
router.delete("/:id", deleteManageLoginVideo);

module.exports = router;
