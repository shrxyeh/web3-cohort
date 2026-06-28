const { Router } = require("express");
const router = Router();
const { User, Course } = require("../db");
const jwt = require("jsonwebtoken");
const userMiddleware = require("../middleware/user");
const bcrypt = require("bcrypt");
const { JWT_SECRET } = require("../config");

// User Signup
router.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    username,
    password: hashedPassword,
  });

  if (!newUser) {
    return res.status(500).json({
      message: "Error creating user",
    });
  }

  res.json({
    msg: "User created successfully",
  });
});

// User Signin
router.post("/signin", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) {
    return res.status(401).json({ msg: "User not found" });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    return res.status(403).json({ msg: "Invalid credentials" });
  }

  const token = jwt.sign(
    { username: user.username, _id: user._id },
    JWT_SECRET
  );

  res.json({
    msg: "Signed in successfully",
    token,
  });
});

// Get All Courses
router.get("/courses", async (req, res) => {
  const courses = await Course.find({});
  res.json({
    message: "All courses fetched successfully",
    courses,
  });
});

// Purchase a Course
router.post("/courses/:courseId", userMiddleware, async (req, res) => {
  const courseId = req.params.courseId;

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  await User.updateOne(
    { _id: req.user._id },
    { $push: { purchasedCourses: courseId } }
  );

  res.json({
    message: "Course purchased successfully",
  });
});

// Get Purchased Courses
router.get("/purchasedCourses", userMiddleware, async (req, res) => {
  const user = await User.findById(req.user._id).populate("purchasedCourses");

  if (!user) {
    return res.status(401).json({ msg: "User not found" });
  }

  res.json({
    message: "Purchased courses fetched successfully",
    purchasedCourses: user.purchasedCourses,
  });
});

module.exports = router;
