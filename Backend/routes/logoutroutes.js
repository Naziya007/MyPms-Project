const express = require("express");
const auth = require("../Middleware/auth.js");
const router = express.Router();

// LOGOUT API
router.post("/logout", auth, (req, res) => {
  
  
  res.json({ msg: "Logged out successfully" });
});

module.exports = router;
