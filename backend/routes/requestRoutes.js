
const express = require("express");
const router = express.Router();

const {
  createRequest,
  getMyRequests,
  updateRequestStatus,
} = require("../controllers/requestController");

const protect = require("../middleware/authMiddleware");

// Send a learning request
router.post("/", protect, createRequest);

// Get my sent and received requests
router.get("/", protect, getMyRequests);

// Accept or reject a request
router.put("/:id", protect, updateRequestStatus);

module.exports = router;
