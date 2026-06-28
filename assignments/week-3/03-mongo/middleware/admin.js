const { Admin } = require("../db/index");
const express = require("express");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());

async function adminMiddleware(req, res, next) {
  const { username, password } = req.headers;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing credentials" });
  }

  const admin = await Admin.findOne({ username });

  if (!admin) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const isPasswordValid = await bcrypt.compare(password, admin.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  req.admin = admin;

  next(); // allow request to proceed
}

module.exports = adminMiddleware;
