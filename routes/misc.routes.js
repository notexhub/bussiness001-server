const express = require("express");
const {
  createCopyBtn, getCopyBtns,
  createQuickLink, getQuickLinks,
  createAddCookiesPlatform, getAddCookiesPlatforms, updateAddCookiesPlatform, deleteAddCookiesPlatform,
  createMessage, getMessages
} = require("../controllers/misc.controller");
const { acquireSlot, updateHeartbeat, releaseSlot, uploadCookiesToPlatform, checkSlotStatus, getLatestCookies } = require("../controllers/slot.controller");
const auth = require("../middlewares/auth");

const router = express.Router();

router.post("/copy-btn", createCopyBtn);
router.get("/copy-btn", getCopyBtns);

router.post("/quick-links", createQuickLink);
router.get("/quick-links", getQuickLinks);

router.post("/add_cockies_platform", createAddCookiesPlatform);
router.get("/add_cockies_platform", getAddCookiesPlatforms);
router.patch("/add_cockies_platform/:id", updateAddCookiesPlatform);
router.delete("/add_cockies_platform/:id", deleteAddCookiesPlatform);

router.post("/slots", auth, acquireSlot);
router.post("/slots/:slotId/heartbeat", updateHeartbeat);
router.post("/slots/:slotId/release", releaseSlot);
router.delete("/slots/:slotId", releaseSlot);
router.post("/platform_cookies", uploadCookiesToPlatform);
router.get("/slots/:slotId", checkSlotStatus);
router.get("/platform_cookies", getLatestCookies);

router.post("/message", createMessage);
router.get("/message", getMessages);

module.exports = router;
