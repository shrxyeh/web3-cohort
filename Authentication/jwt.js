//created token by JWT
const express = require("express");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "SHREYASHNAIK";

const app = express();
app.use(express.json());

let users = [];
let isAuthenticated = false;

app.post("/signup", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required",
    });
  }

  users.push({
    username: username,
    password: password,
  });
  console.log(users);

  res.json({ message: "You are signed up successfully" });
});
app.post("/signin", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  let foundUsername = users.find((user) => {
    if (user.username === username && user.password === password) {
      return true;
    } else {
      return false;
    }
  });

  if (foundUsername) {
    isAuthenticated = true;
    const token = jwt.sign(
      {
        username: username,
      },
      JWT_SECRET
    );
    res.json({
      message: "You are successfulyy signed in",
      token: token,
    });
  } else {
    return res.status(400).json({
      message: "Username password are wrong",
    });
  }
  isAuthenticated = false;
  console.log(users);
});
function auth(req, res, next) {
  const token = req.headers.token;
  const decodedData = jwt.verify(token, JWT_SECRET);
  if (decodedData.username) {
    req.username = decodedData.username;
    next();
  } else {
    res.json({
      message: "Unauthorized access",
    });
  }
}
app.use(auth);

app.get("/me", (req, res) => {
  let foundToken = users.find((user) => user.username === req.username);

  if (foundToken) {
    res.json({
      username: foundToken.username,
      password: foundToken.password,
    });
  } else {
    return res.status(400).json({
      message: "Token invalid ",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
