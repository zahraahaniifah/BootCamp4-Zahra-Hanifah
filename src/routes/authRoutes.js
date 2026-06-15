const express = require("express");
const router = express.Router();

const authController = require("../controller/auth.controller");

const {
  authenticate,
  authorize,
} = require("../middlewares/authMiddleware");

router.post("/register", authController.register);

router.post("/login", authController.login);

router.post("/token/refresh", authController.refreshToken);

router.get(
  "/profile",
  authenticate,
  (req, res) => {
    res.json({
      message: "Selamat datang!",
      user: req.user,
    });
  }
);

router.put(
  "/change-password",
  authenticate,
  authController.changePassword
);

router.get(
  "/admin/dashboard",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    res.json({
      message: "Dashboard admin.",
    });
  }
);

router.get(
  "/content/review",
  authenticate,
  authorize("ADMIN", "MODERATOR"),
  (req, res) => {
    res.json({
      message: "Konten untuk direview.",
    });
  }
);

module.exports = router;