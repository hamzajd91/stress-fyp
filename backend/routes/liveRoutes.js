const express = require("express");
const axios = require("axios");
const router = express.Router();
const { getLatestData } = require("../services/rabbitConsumer");

const PYTHON_API = "http://127.0.0.1:5001";

// START LIVE DETECTION
router.post("/start", async (req, res) => {
  try {
    const { userId, baseline } = req.body;

    console.log("Live start request received:", { userId, baseline });  

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    if (!baseline) {
      return res.status(400).json({
        error: "No baseline found. Please calibrate first.",
      });
    }

    const response = await axios.post(`${PYTHON_API}/start`, {
      user_id: userId,
      baseline,
    });

    return res.json({
      message: "Live started",
      streamUrl: `${PYTHON_API}/stream`,
      python: response.data,
    });
  } catch (err) {
    console.error("Live start error:", err.response?.data || err.message);
    return res.status(500).json({
      error: "Failed to start live detection",
      details: err.response?.data || err.message,
    });
  }
});

// STOP
router.post("/stop", async (req, res) => {
  try {
    const response = await axios.get(`${PYTHON_API}/stop`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to stop" });
  }
});

router.get("/status/:userId", (req, res) => {
  const data = getLatestData(req.params.userId);

  if (!data) {
    return res.json({ message: "No data yet" });
  }

  res.json(data);
});

module.exports = router;