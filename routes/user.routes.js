const express = require("express");
const { createUser, getUsers, getUserByEmail, deleteUser, updateUser } = require("../controllers/user.controller");

const router = express.Router();

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:email", getUserByEmail);
router.patch("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
