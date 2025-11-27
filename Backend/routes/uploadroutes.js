const express = require("express");
const router = express.Router();
const upload = require("../Middleware/upload.js");
const Image = require("../model/image.js");
const auth = require("../Middleware/auth.js");
const User= require("../model/UserModel.js");

router.post("/upload", auth, upload.single("image"), async (req, res) => {
  try {
    const newImage = await Image.create({
      url: req.file.path,
      user: {
        id: req.user._id,
        name: req.user.name
      }
    });

    res.json({
      success: true,
      message: "Image uploaded successfully",
      data: newImage
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
router.get("/uploads-list", auth, async (req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
// DELETE single image by ID (Admin only)
router.delete("/upload/:id", auth, async (req, res) => {
  try {
    // Only admin can delete
    if (req.user.role !== 2) {
      return res.status(403).json({ success: false, message: "Only admin can delete images" });
    }

    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ success: false, message: "Image not found" });
    }

    await image.deleteOne();

    res.json({ success: true, message: "Image deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
// GIVE POINTS TO USER (Admin Only)
router.post("/give-points/:imageId", auth, async (req, res) => {
  try {
    if (req.user.role !== 2) {
      return res.status(403).json({ success: false, message: "Only admin can give points" });
    }

    let { points } = req.body;
    points = Number(points);
    if (isNaN(points) || points < 1 || points > 10) {
      return res.status(400).json({ success: false, message: "Points must be 1-10" });
    }

    const image = await Image.findById(req.params.imageId);
    if (!image) return res.status(404).json({ success: false, message: "Image not found" });

    const user = await User.findById(image.user.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    // Add points
    user.points = (user.points || 0) + points;

    // Record history
    user.pointsHistory.push({
      points,
      givenByAdmin: req.user.name // admin name
    });

    await user.save();

    res.json({
      success: true,
      message: `${points} points given to ${user.name} by ${req.user.name}`,
      userId: user._id,
      newPoints: user.points
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
// GET USER POINTS AND HISTORY
router.get("/user-points/:userId", auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("points pointsHistory name");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});
//reedeem points
router.post("/redeem-points/:userId", async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        if (!user) return res.json({ success: false, message: "User not found" });

        user.points = 0; // Reset points
        user.save();

        return res.json({
            success: true,
            updatedPoints: 0
        });

    } catch (err) {
        return res.status(500).json({ success: false, message: "Server Error" });
    }
});
router.get("/me", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: "Server Error" });
    }
});




module.exports = router;
