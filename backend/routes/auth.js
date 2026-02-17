const express = require("express");
const router = express.Router();
const { loginUser } = require("../controllers/authController.js");

// Login endpoint
router.post("/login", loginUser);

module.exports = router;
