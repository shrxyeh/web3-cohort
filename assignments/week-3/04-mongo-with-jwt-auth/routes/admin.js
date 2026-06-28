const express = require("express");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config.js");
const bcrypt = require("bcrypt");
const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const { Admin, Course } = require("../db/index.js");

const router = Router();

// Admin Signup Route
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ msg: "Invalid credentials" });
  }

  const existingAdmin = await Admin.findOne({ username });
  if (existingAdmin) {
    return res.status(409).json({ msg: "Admin already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await Admin.create({
    username,
    password: hashedPassword,
  });

  res.json({ message: "Admin created successfully" });
});

// Admin Signin Route
router.post("/signin", async (req, res) => {
  const { username, password } = req.body;

  const userExists = await Admin.findOne({ username });

  if (!userExists) {
    return res.status(401).json({ msg: "Incorrect email or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, userExists.password);

  if (!isPasswordValid) {
    return res.status(401).json({ msg: "Incorrect email or password" });
  }

  const token = jwt.sign(
    { username: userExists.username, _id: userExists._id },
    JWT_SECRET
  );

  res.json({ msg: "Signed in successfully", token });
});

// Create Course Route
router.post("/courses", adminMiddleware, async (req, res) => {
  const { title, description, price, imageURL } = req.body;

  const newCourse = await Course.create({
    title,
    description,
    price,
    imageURL,
  });

  res.json({
    message: "Course created successfully",
    courseId: newCourse._id,
  });
});

// Get All Courses Route
router.get("/courses", adminMiddleware, async (req, res) => {
  const allCourses = await Course.find({});

  res.json({
    message: "All courses fetched successfully",
    courses: allCourses,
  });
});

module.exports = router;
