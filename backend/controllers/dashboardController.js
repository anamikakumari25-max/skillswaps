
const Skill = require("../models/Skill");
const Request = require("../models/Request");

const getDashboard = async (req, res) => {
  try {
    const userId = req.userId;

    // Count skills
    const teachingSkills = await Skill.countDocuments({
      user: userId,
      type: "Teach",
    });

    const learningSkills = await Skill.countDocuments({
      user: userId,
      type: "Learn",
    });

    // Count requests
    const sentRequests = await Request.countDocuments({
      sender: userId,
    });

    const receivedRequests = await Request.countDocuments({
      receiver: userId,
    });

    // Count request statuses
    const pendingRequests = await Request.countDocuments({
      receiver: userId,
      status: "Pending",
    });

    const acceptedRequests = await Request.countDocuments({
      $or: [
        { sender: userId },
        { receiver: userId },
      ],
      status: "Accepted",
    });

    res.status(200).json({
      message: "Dashboard data fetched successfully",
      dashboard: {
        teachingSkills,
        learningSkills,
        sentRequests,
        receivedRequests,
        pendingRequests,
        acceptedRequests,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard data",
      error: error.message,
    });
  }
};

module.exports = { getDashboard };
