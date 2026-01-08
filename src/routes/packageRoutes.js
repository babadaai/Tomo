const express = require("express");
const router = express.Router();
const { createPackage, getAllPackages, deletePackage } = require("../controller/packageController");
const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

router.get("/", getAllPackages);
router.delete("/:id", protect, deletePackage);

router.post("/", protect, upload.array("gallery", 10), createPackage);

module.exports = router;