const express = require("express");
const router = express.Router();
const { createHotel, getHotel, deleteHotel } = require('../controller/hotelcontroller');
const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

router.post("/", protect, upload.array("gallery", 10), createHotel);
router.get('/', getHotel)
router.delete("/:id", protect, deleteHotel);

module.exports = router;