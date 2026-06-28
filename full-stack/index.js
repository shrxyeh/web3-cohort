const express = require("express");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "SHREYASHNAIK";

const app = express();
app.use(express.json());

let users = [];

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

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
    const token = jwt.sign(
      {
        username: foundUsername.username,
      },
      JWT_SECRET
    );
    res.json({
      message: "You are successfully signed in",
      token: token,
    });
  } else {
    return res.status(401).json({
      message: "Username or password are wrong",
    });
  }
  console.log(users);
});

// Auth middleware function
function auth(req, res, next) {
  try {
    // Check both 'token' and 'authorization' headers for flexibility
    const token = req.headers.token || req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    const decodedData = jwt.verify(token, JWT_SECRET);
    if (decodedData.username) {
      req.username = decodedData.username;
      next();
    } else {
      return res.status(401).json({
        message: "Invalid token",
      });
    }
  } catch (error) {
    return res.status(401).json({
      message: "Token verification failed",
    });
  }
}

// Apply auth middleware only to protected routes
app.get("/me", auth, (req, res) => {
  let foundUser = users.find((user) => user.username === req.username);

  if (foundUser) {
    res.json({
      username: foundUser.username,
      password: foundUser.password,
    });
  } else {
    return res.status(404).json({
      message: "User not found",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
