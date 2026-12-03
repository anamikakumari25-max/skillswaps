
const express = require("express");
const router = express.Router();

const { getDashboard } = require("../controllers/dashboardController");
const protect = require("../middleware/authMiddleware");

// Get logged-in student's dashboard
router.get("/", protect, getDashboard);

module.exports = router;
