const express = require("express");
const {
  getProperties,
  addProperty,
} = require("../controllers/propertyController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getProperties);
router.post("/", authMiddleware, addProperty);

module.exports = router;
