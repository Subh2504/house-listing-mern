
const express = require("express");

const {
  getProperties,
  addProperty,
  getMyProperties,
  updateProperty,
  getPropertyStats,
} = require("../controllers/propertyController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", getProperties);

// Public property statistics
router.get("/stats", getPropertyStats);

// Protected routes
router.get("/mine", authMiddleware, getMyProperties);

router.post("/", authMiddleware, addProperty);

// Update an existing property
router.put("/:id", authMiddleware, updateProperty);

module.exports = router;
