const { Router } = require("express");
const router = Router();
const { User, Course } = require("../db/index.js");
const userMiddleware = require("../middleware/user");
const bcrypt = require("bcrypt");

// User Routes
router.post("/signup", async (req, res) => {
  // Implement user signup logic
  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    username: username,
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

router.get("/courses", async (req, res) => {
  // Implement listing all courses logic
  const courseFind = await Course.find({});
  res.json({
    message: "All courses fetched successfully",
    courses: courseFind,
  });
});

router.post("/courses/:courseId", userMiddleware, async (req, res) => {
  // Implement course purchase logic
  const courseId = req.params.courseId;
  const user = req.user;

  const course = await Course.findById(courseId);
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }

  await User.updateOne(
    { _id: user._id },
    { $push: { purchasedCourses: courseId } }
  );
  res.json({
    message: "Course purchased successfully",
  });
});

router.get("/purchasedCourses", userMiddleware, async (req, res) => {
  // Implement fetching purchased courses logic
  const user = await User.findById(req.user._id).populate("purchasedCourses");
  if (!user) {
    return res.status(401).json({
      msg: "User not found",
    });
  }
  res.json({
    message: "Purchased courses fetched successfully",
    purchasedCourses: user.purchasedCourses,
  });
});

module.exports = router;
