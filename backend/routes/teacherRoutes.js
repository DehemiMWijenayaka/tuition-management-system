
const express = require("express");
const router = express.Router();
const Teacher = require("../models/Teacher");
const bcrypt = require("bcryptjs");

// Register Teacher
router.post("/register", async (req, res) => {
  try {
    const {
      teacherCode,
      fullName,
      email,
      phone,
      subject,
      qualification,
      password
    } = req.body;

    const existingTeacher = await Teacher.findOne({
      email: email.toLowerCase()
    });

    if (existingTeacher) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const teacher = new Teacher({
      teacherCode,
      fullName,
      email,
      phone,
      subject,
      qualification,
      password: hashedPassword
    });

    const savedTeacher = await teacher.save();

    res.status(201).json({
      message: "Teacher registered successfully",
      teacher: {
        id: savedTeacher._id,
        teacherCode: savedTeacher.teacherCode,
        fullName: savedTeacher.fullName,
        email: savedTeacher.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// Get all teachers
router.get("/", async (req, res) => {
  try {
    const teachers = await Teacher.find().select("-password");

    res.status(200).json({
      message: "Teachers fetched successfully",
      teachers
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
