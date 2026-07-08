const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// ==========================
// GET All Students
// ==========================

router.get("/", async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ==========================
// GET Student By ID
// ==========================

router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// ==========================
// POST Add Student
// ==========================

router.post("/", async (req, res) => {
  try {
    const student = await Student.create(req.body);

    res.status(201).json({
      success: true,
      message: "Student Added Successfully",
      data: student,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }
});

// ==========================
// UPDATE Student
// ==========================

router.put("/:id", async (req, res) => {

  try {

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student Updated Successfully",
      data: student,
    });

  } catch (error) {

    res.status(400).json({
      success: false,
      message: error.message,
    });

  }

});

// ==========================
// DELETE Student
// ==========================

router.delete("/:id", async (req, res) => {

  try {

    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student Deleted Successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

});

// ==========================
// Export Router
// ==========================

module.exports = router;