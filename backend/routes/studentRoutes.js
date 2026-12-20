
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

// Register Student
router.post("/register", async (req, res) => {
  try {
    const student = new Student(req.body);

    const savedStudent = await student.save();

    res.status(201).json({
      message: "Student registered successfully!",
      student: savedStudent
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get all Students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
