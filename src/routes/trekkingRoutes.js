const express = require("express");
const router = express.Router()
const { createTrekking, getTrekking, deleteTrekking } = require("../controller/trekkingController")

const { protect } = require("../middleware/auth");
const upload = require("../config/cloudinary");

router.post("/", protect, upload.array("gallery", 10), createTrekking);
router.get("/", getTrekking)
router.delete("/:id", protect, deleteTrekking);


module.exports = router;
