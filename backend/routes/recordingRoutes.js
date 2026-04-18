const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const axios = require("axios");
const ffmpeg = require("fluent-ffmpeg");
const ffmpegPath = require("ffmpeg-static");
const User = require("../models/users");

const router = express.Router();

ffmpeg.setFfmpegPath(ffmpegPath);

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath, { recursive: true });
}

const recordedVideosDir = path.join(__dirname, "..", "uploads", "recordedVideos");
ensureDir(recordedVideosDir);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, recordedVideosDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname) || ".webm";
    const safeExt = ext.toLowerCase();
    const name = `calibration_${Date.now()}${safeExt}`;
    cb(null, name);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ["video/webm", "video/mp4", "application/octet-stream"];
  if (allowed.includes(file.mimetype)) return cb(null, true);

  return cb(new Error("Only video files (webm/mp4) are allowed"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 200 * 1024 * 1024,
  },
});

function convertToMp4(inputPath) {
  return new Promise((resolve, reject) => {
    const parsed = path.parse(inputPath);
    const outputPath = path.join(parsed.dir, `${parsed.name}_converted.mp4`);

    ffmpeg(inputPath)
      .outputOptions([
        "-vf fps=30",
        "-vsync cfr",
        "-c:v libx264",
        "-preset fast",
        "-pix_fmt yuv420p",
        "-movflags +faststart",
        "-c:a aac",
        "-b:a 128k",
      ])
      .format("mp4")
      .on("start", (cmd) => {
        console.log("FFmpeg command:", cmd);
      })
      .on("end", () => {
        console.log("Conversion finished:", outputPath);
        resolve(outputPath);
      })
      .on("error", (err) => {
        console.error("FFmpeg error:", err.message);
        reject(err);
      })
      .save(outputPath);
  });
}

router.post("/calibration", upload.single("file"), async (req, res) => {
  let originalPath = null;
  let convertedPath = null;

  try {
    console.log("------ /calibration request received ------");
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);

    if (!req.file) {
      return res.status(400).json({ error: "No file received" });
    }

    const { userId, userName } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    originalPath = req.file.path;
    console.log("Saved original video:", originalPath);

    const originalExt = path.extname(originalPath).toLowerCase();

    if (originalExt === ".mp4") {
      convertedPath = originalPath;
      console.log("File already mp4, skipping conversion.");
    } else {
      convertedPath = await convertToMp4(originalPath);
    }

    console.log("Sending video to Python API:", convertedPath);
    console.log("With userName:", userName);
    console.log("With videoPath:", convertedPath);

    const pythonResponse = await axios.post("http://127.0.0.1:8000/analyze", {
      video_path: convertedPath,
      user_name: userName || "Unknown",
    });

    const analysisData = pythonResponse.data;
    console.log("Analysis result from Python API:", analysisData);

    const calibrationPayload = {
      user_name: analysisData.user_name || userName || "Unknown",
      profile_created: analysisData.profile_created || false,
      last_updated: analysisData.last_updated || new Date(),
      calibration_source: analysisData.calibration_source || "video_upload",
      originalFileName: req.file.filename,
      convertedFileName: path.basename(convertedPath),
      baseline: analysisData.baseline || null,
    };

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          "moduleData.baseline": calibrationPayload,
        },
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        error: "User not found",
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Calibration saved successfully",
      fileName: req.file.filename,
      convertedFileName: path.basename(convertedPath),
      analysis: analysisData,
      savedToUserId: updatedUser._id,
      baseline: updatedUser.moduleData?.baseline || null,
    });
  } catch (error) {
    console.error("Calibration route error:", error);

    return res.status(500).json({
      error: "Video saved but analysis failed",
      details: error.message,
    });
  } finally {
    try {
      if (
        originalPath &&
        convertedPath &&
        originalPath !== convertedPath &&
        fs.existsSync(originalPath)
      ) {
        fs.unlinkSync(originalPath);
        console.log("Deleted original file:", originalPath);
      }
    } catch (cleanupErr) {
      console.error("Cleanup error:", cleanupErr.message);
    }
  }
});

module.exports = router;