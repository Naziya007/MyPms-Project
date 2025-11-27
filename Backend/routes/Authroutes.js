const express = require("express");
const router = express.Router();
const User = require("../model/UserModel");
const generateToken = require("../utils/generateToken");

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const user = await User.create({
      name,
      email,
      password,
      role: role || 1
    });

    res.json({
      msg: "Registered successfully",
      token: generateToken(user._id, user.role),
    });

  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    res.json({
      msg: "Login successful",
      token: generateToken(user._id, user.role),
    });

  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});


module.exports = router;

