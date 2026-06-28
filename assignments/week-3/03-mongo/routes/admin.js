const express = require("express");
const bcrypt = require("bcrypt");
const { Router } = require("express");
const adminMiddleware = require("../middleware/admin");
const { Admin, Course } = require("../db/index.js");
const router = Router();
const app = express();
app.use(express.json());

// Admin Routes
router.post("/signup", async (req, res) => {
  // Implement admin signup
  const { username, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  await Admin.create({
    username: username,
    password: hashedPassword,
  });

  res.json({
    message: "Admin created successfully",
  });
});

router.post("/courses", adminMiddleware, async (req, res) => {
  // Implement course creation logic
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

router.get("/courses", adminMiddleware, async (req, res) => {
  // Implement fetching all courses logic
  const allCourses = await Course.find({});
  res.json({
    message: "All courses fetched successfully",
    courses: allCourses,
  });
});

module.exports = router;
