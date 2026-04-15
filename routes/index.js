const express = require("express");
const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const platformRoutes = require("./platform.routes");
const subscriptionRoutes = require("./subscription.routes");
const categoryRoutes = require("./category.routes");
const orderRoutes = require("./order.routes");
const couponRoutes = require("./coupon.routes");
const videoRoutes = require("./video.routes");
const cookiesVideoRoutes = require("./cookies-video.routes");
const miscRoutes = require("./misc.routes");
const adminRoutes = require("./admin.routes");
const settingsRoutes = require("./settings.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/platform", platformRoutes);
router.use("/subscription", subscriptionRoutes);
router.use("/category", categoryRoutes);
router.use("/order", orderRoutes);
router.use("/coupon", couponRoutes);
router.use("/video", videoRoutes);
router.use("/cookies-video", cookiesVideoRoutes);
router.use("/admin", adminRoutes);
router.use("/settings", settingsRoutes);
router.use("/", miscRoutes);

module.exports = router;
