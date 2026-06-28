const Admin = require("../db/index");
const express = require("express");
const bcrypt = require("bcrypt"); // if you store hashed passwords

const app = express();
app.use(express.json());

async function userMiddleware(req, res, next) {
  const { username, password } = req.headers;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing credentials" });
  }

  const user = await Admin.User.findOne({ username });

  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  req.user = user;

  next(); // allow request to proceed
}

module.exports = userMiddleware;
