const express = require("express");
const router = express.Router();
const Instructor = require("../models/instructorModel");

router.post("/", async (req, res) => {
  const instructor = await Instructor.create(req.body);
  res.send(instructor);
});

router.get("/", async (req, res) => {
  const instructors = await Instructor.find();
  res.send(instructors);
});

module.exports = router;
