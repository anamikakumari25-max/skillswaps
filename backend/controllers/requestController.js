
const Request = require("../models/Request");
const Skill = require("../models/Skill");

// CREATE LEARNING REQUEST
const createRequest = async (req, res) => {
  try {
    const { skillId, message } = req.body;

    if (!skillId) {
      return res.status(400).json({
        message: "Skill ID is required",
      });
    }

    // Find skill
    const skill = await Skill.findById(skillId);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    // Student cannot request their own skill
    if (skill.user.toString() === req.userId) {
      return res.status(400).json({
        message: "You cannot request your own skill",
      });
    }

    // Only request skills that are offered for teaching
    if (skill.type !== "Teach") {
      return res.status(400).json({
        message: "You can only request skills offered for teaching",
      });
    }

    // Check duplicate pending request
    const existingRequest = await Request.findOne({
      skill: skillId,
      sender: req.userId,
      status: "Pending",
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "You have already requested this skill",
      });
    }

    // Create request
    const newRequest = await Request.create({
      skill: skillId,
      sender: req.userId,
      receiver: skill.user,
      message,
    });

    res.status(201).json({
      message: "Learning request sent successfully",
      request: newRequest,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to send request",
      error: error.message,
    });
  }
};

// GET MY SENT AND RECEIVED REQUESTS
const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({
      $or: [
        { sender: req.userId },
        { receiver: req.userId },
      ],
    })
      .populate("skill", "title category level")
      .populate("sender", "name email")
      .populate("receiver", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: requests.length,
      requests,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch requests",
      error: error.message,
    });
  }
};

// ACCEPT OR REJECT REQUEST
const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Accepted or Rejected",
      });
    }

    const request = await Request.findOne({
      _id: req.params.id,
      receiver: req.userId,
    });

    if (!request) {
      return res.status(404).json({
        message: "Request not found or unauthorized",
      });
    }

    if (request.status !== "Pending") {
      return res.status(400).json({
        message: "This request has already been processed",
      });
    }

    request.status = status;
    await request.save();

    res.status(200).json({
      message: `Request ${status.toLowerCase()} successfully`,
      request,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update request",
      error: error.message,
    });
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  updateRequestStatus,
};
