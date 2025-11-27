const express = require("express");
const auth = require("../Middleware/auth.js");
const checkRole = require("../Middleware/roleMiddleware.js");

const router = express.Router();

router.get("/user-data", auth, checkRole([1, 2]), (req, res) => {
  res.json({ msg: "User or Admin can access this!" });
});

router.get("/admin-only", auth, checkRole([2]), (req, res) => {
  res.json({ msg: "Admin dashboard access!" });
});

module.exports = router;
