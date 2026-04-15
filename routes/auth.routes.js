const express = require("express");
const { signup, login, logout, getMe, admin_getMe, admin_login, admin_logout } = require("../controllers/auth.controller");
const validate = require("../middlewares/validate");
const { signupSchema, loginSchema } = require("../validations/auth.validation");

const auth = require("../middlewares/auth");

const router = express.Router();

router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);
router.post("/admin_login", validate(loginSchema), admin_login);
router.post("/admin_logout", admin_logout); 
router.post("/logout", logout);
router.get("/me", auth, getMe);
router.get("/admin_me", auth, admin_getMe);

module.exports = router;
