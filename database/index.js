const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const { UserModel, TodoModel } = require("./db.js");
const { auth, JWT_SECRET } = require("./auth.js");

mongoose.connect(
  "mongodb+srv://shreyashnaik:od5YZkKF5jN07aIK@cluster0.msxme1v.mongodb.net/todo-app-shreyash"
);

const app = express();
app.use(express.json());

// Signup Route
app.post("/signup", async (req, res) => {
  const requireBody = z.object({
    email: z.string().email(),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters long")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Must include at least one special character"
      ),
    name: z.string().min(1),
  });

  const result = requireBody.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      message: "Invalid request body",
      error: result.error,
    });
  }

  const { email, password, name } = req.body;

  try {
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    await UserModel.create({
      email,
      password: hashPassword,
      name,
    });

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Signin Route
app.post("/signin", async (req, res) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (isPasswordValid) {
    const token = jwt.sign({ id: user._id }, JWT_SECRET);
    res.json({
      message: "You are signed in successfully",
      token,
    });
  } else {
    res.status(401).json({ message: "Invalid email or password" });
  }
});

// Create Todo Route
app.post("/todo", auth, async (req, res) => {
  const userId = req.userId;
  const { title } = req.body;

  try {
    await TodoModel.create({
      title,
      userId,
    });

    res.json({ message: "Todo created successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to create todo" });
  }
});

// Get Todos Route
app.get("/todo", auth, async (req, res) => {
  const userId = req.userId;

  try {
    const todos = await TodoModel.find({ userId });
    res.json({ todos });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch todos" });
  }
});

// Start Server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
