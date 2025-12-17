const express = require("express");
const router = express.Router();
const auth = require("../controllers/authControllers");

router.get("/login", auth.login);
router.post("/login", auth.handleLogin);
router.get("/register", auth.register);
router.post("/register", auth.handleRegister);
router.get("/logout", auth.handleLogout);

module.exports = router;
