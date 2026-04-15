const express = require("express");
const { createAdmin, getAdmins, getAdminByEmail, updateAdmin, deleteAdmin } = require("../controllers/admin.controller");
const auth = require("../middlewares/auth");

const router = express.Router();

router.post("/", auth, createAdmin);
router.get("/", auth, getAdmins);
router.get("/:email", auth, getAdminByEmail);
router.patch("/:id", auth, updateAdmin);
router.delete("/:id", auth, deleteAdmin);

module.exports = router;
