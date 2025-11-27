const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// CLOUDINARY STORAGE SETTING
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "uploads",        // Cloudinary folder name
    allowed_formats: ["jpg", "png", "jpeg", "gif"]
  }
});

const upload = multer({ storage });

module.exports = upload;
