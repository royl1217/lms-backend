const mongoose = require("mongoose");

const assessmentSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  maxScore: Number,
  title: String,
});

module.exports = mongoose.model("Assessment", assessmentSchema);
