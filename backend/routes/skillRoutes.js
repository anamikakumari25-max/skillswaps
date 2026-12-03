
const express = require("express");
const router = express.Router();

const {
  createSkill,
  getAllSkills,
  deleteSkill,
} = require("../controllers/skillController");

const protect = require("../middleware/authMiddleware");

// Get all skills (Public)
router.get("/", getAllSkills);

// Add a new skill (Login required)
router.post("/", protect, createSkill);

// Delete a skill (Login required)
router.delete("/:id", protect, deleteSkill);

module.exports = router;
