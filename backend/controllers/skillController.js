
const Skill = require("../models/Skill");

// ADD NEW SKILL
const createSkill = async (req, res) => {
  try {
    const { title, description, category, level, type } = req.body;

    if (!title || !description || !category || !type) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    if (!["Teach", "Learn"].includes(type)) {
      return res.status(400).json({
        message: "Type must be Teach or Learn",
      });
    }

    const skill = await Skill.create({
      title,
      description,
      category,
      level,
      type,
      user: req.userId,
    });

    res.status(201).json({
      message: "Skill added successfully",
      skill,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add skill",
      error: error.message,
    });
  }
};

// GET ALL SKILLS + SEARCH + CATEGORY FILTER
const getAllSkills = async (req, res) => {
  try {
    const { search, category, type, level } = req.query;

    const filter = {};

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    if (category) {
      filter.category = category;
    }

    if (type) {
      filter.type = type;
    }

    if (level) {
      filter.level = level;
    }

    const skills = await Skill.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: skills.length,
      skills,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch skills",
      error: error.message,
    });
  }
};

// DELETE OWN SKILL
const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found or you are not authorized",
      });
    }

    res.status(200).json({
      message: "Skill deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete skill",
      error: error.message,
    });
  }
};

module.exports = {
  createSkill,
  getAllSkills,
  deleteSkill,
};
