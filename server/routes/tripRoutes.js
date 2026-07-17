const express = require("express");

const {
  createTrip,
  getTrips,
  updateTrip,
  deleteTrip,
  uploadTripPhoto,
  getPublicProfile,
} = require("../controllers/tripController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

const router = express.Router();

/* ==========================
   Public Routes
========================== */

// Anyone can view a user's trips
router.get("/public/:userId", getPublicProfile);

/* ==========================
   Protected Routes
========================== */

// Create Trip
router.post("/", authMiddleware, createTrip);

// Get All Trips
router.get("/", authMiddleware, getTrips);

// Update Trip
router.put("/:id", authMiddleware, updateTrip);

// Upload Trip Photo
router.post(
  "/:id/upload",
  authMiddleware,
  upload.single("image"),
  uploadTripPhoto
);

// Delete Trip
router.delete("/:id", authMiddleware, deleteTrip);

module.exports = router;