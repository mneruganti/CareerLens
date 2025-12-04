const express = require("express");
const multer = require("multer");
const fs = require("fs");
const axios = require("axios");
const Resume = require("../models/resumeModel");

require("dotenv").config();

const router = express.Router();

// Multer for file uploads
const upload = multer({ dest: "uploads/" });

// -------------------------------
//  FREE API: AFFINDA RESUME PARSER
// -------------------------------
router.post("/parse-resume", upload.single("file"), async (req, res) => {
  try {
    const filePath = req.file.path;

    // Create a stream of the uploaded PDF
    const fileStream = fs.createReadStream(filePath);

    // Send the file to Affinda API
    const response = await axios.post(
      "https://api.affinda.com/v3/resumes",
      fileStream,
      {
        headers: {
          "Content-Type": req.file.mimetype,
          "Authorization": `Bearer ${process.env.AFFINDA_API_KEY}`,
        },
      }
    );

    const parsed = response.data;

    // Extract fields from API response
    const name = parsed?.data?.name || "";
    const email = parsed?.data?.emails?.[0] || "";

    // Save to MongoDB
    const doc = new Resume({
      uniqueID: req.file.filename,
      name,
      email,
    });
    await doc.save();

    // Remove temp file
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      parsed: parsed.data,
      savedID: doc._id,
    });

  } catch (err) {
    console.error("Affinda Resume Parsing Error:", err.response?.data || err);
    res.status(500).json({
      success: false,
      error: "Resume parsing failed",
      details: err.response?.data || err.message,
    });
  }
});

module.exports = router;
