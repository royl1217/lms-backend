const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Enrollment = require("../models/enrollmentModel");
const School = require("../models/schoolModel");

// Add new record
router.post("/", async (req, res) => {
  try {
    const { courseId, studentId, enrollmentDate } = req.body;

    // Validate required fields
    if (!courseId || !studentId || !enrollmentDate) {
      return res.status(400).json({
        message: "courseId, studentId, and enrollmentDate are required",
      });
    }

    // Validate ObjectId format
    if (
      !mongoose.Types.ObjectId.isValid(courseId) ||
      !mongoose.Types.ObjectId.isValid(studentId)
    ) {
      return res.status(400).json({ message: "Invalid courseId or studentId" });
    }

    // Create new enrollment record
    const newEnrollment = new Enrollment({
      courseId,
      studentId,
      enrollmentDate,
    });

    // Save to database
    const savedEnrollment = await newEnrollment.save();

    res.status(201).json({
      message: "Enrollment created successfully",
      enrollment: savedEnrollment,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get all records
router.get("/", async (req, res) => {
  const enrollments = await Enrollment.find()
    .populate("courseId")
    .populate({ path: "studentId", select: "-password" })
    .populate({
      path: "courseId", // Populates the 'comments' array of the Post
      populate: {
        path: "schoolId", // Populates the 'author' field within each Comment
        model: "School",
      },
    });

  res.send(enrollments);
});

// Get records by studentId
router.get("/:studentid", async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      studentId: req.params.studentid,
    })
      .populate("courseId")
      .populate({ path: "studentId", select: "-password" })
      .populate({
        path: "courseId", // Populates the 'comments' array of the Post
        populate: {
          path: "schoolId", // Populates the 'author' field within each Comment
          model: "School",
        },
      });

    if (!enrollments) {
      return res.status(404).send({ message: "Enrollment not found" });
    }

    res.send(enrollments);
  } catch (error) {
    res.status(500).send({ message: "Server error", error });
  }
});

// Delete record by studentId and courseId
router.delete("/", async (req, res) => {
  try {
    const { studentId, courseId } = req.body;

    // Validate required fields
    if (!studentId || !courseId) {
      return res
        .status(400)
        .json({ message: "studentId and courseId are required" });
    }

    // Validate ObjectId format
    if (
      !mongoose.Types.ObjectId.isValid(studentId) ||
      !mongoose.Types.ObjectId.isValid(courseId)
    ) {
      return res.status(400).json({ message: "Invalid studentId or courseId" });
    }

    // Find and delete the enrollment record
    const deletedEnrollment = await Enrollment.findOneAndDelete({
      studentId: studentId,
      courseId: courseId,
    });

    if (!deletedEnrollment) {
      return res.status(404).json({ message: "Enrollment not found" });
    }

    res.status(200).json({
      message: "Enrollment deleted successfully",
      // enrollment: deletedEnrollment,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
