const express = require("express");
const router = express.Router();
const { createHostel, getHostel, deleteHostel } = require('../controller/hostelController');
const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

router.post("/", protect, upload.array("gallery", 10), createHostel);
router.get('/', getHostel)
router.delete("/:id", protect, deleteHostel);

module.exports = router;
