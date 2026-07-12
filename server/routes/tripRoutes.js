const express = require("express");

const {
  createTrip,
  getTrips,
  updateTrip,
  deleteTrip,
} = require("../controllers/tripController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create Trip
router.post("/", authMiddleware, createTrip);

// Get All Trips
router.get("/", authMiddleware, getTrips);

// Update Trip
router.put("/:id", authMiddleware, updateTrip);

// Delete Trip
router.delete("/:id", authMiddleware, deleteTrip);

module.exports = router;