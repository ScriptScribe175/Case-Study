const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Student = require('../models/Student');

// @route   POST /api/courses/add
// @desc    Add a new course to the database
router.post('/add', async (req, res) => {
    console.log("Adding course:", req.body);
    try {
        const { courseName, courseCode, instructor, credits, capacity } = req.body;

        // Validation: Check if course code exists
        let existingCourse = await Course.findOne({ courseCode });
        if (existingCourse) {
            return res.status(400).json({ message: 'Course code already exists' });
        }

        const newCourse = new Course({
            courseName,
            courseCode,
            instructor,
            credits,
            capacity
        });

        await newCourse.save();
        res.status(201).json({ message: 'Course created successfully!', course: newCourse });
    } catch (err) {
        console.error("Save Error:", err.message);
        res.status(500).json({ message: 'Server Error', error: err.message });
    }
});

// @route   GET /api/courses/all
// @desc    Get all courses for the student dashboard
router.get('/all', async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/courses/enroll
// @desc    Enroll a student in a specific course
router.post('/enroll', async (req, res) => {
    const { studentId, courseId } = req.body;
    try {
        const student = await Student.findById(studentId);
        if (!student) return res.status(404).json({ message: 'Student not found' });

        // Check if already enrolled
        if (student.enrolledCourses.includes(courseId)) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }

        student.enrolledCourses.push(courseId);
        await student.save();
        res.json({ message: 'Enrollment successful!' });
    } catch (err) {
        res.status(500).json({ message: 'Enrollment failed' });
    }
});

module.exports = router;