const express = require("express");
const router = express.Router();
const Assessment = require("../models/assessmentModel");

router.post("/", async (req, res) => {
  const assessment = await Assessment.create(req.body);
  res.send(assessment);
});

router.get("/", async (req, res) => {
  const assessments = await Assessment.find().populate("courseId");
  res.send(assessments);
});

module.exports = router;
