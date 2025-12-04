const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  uniqueID: String,
  name: String,
  email: String,
});

module.exports = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);
