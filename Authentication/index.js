//created token manually
const express = require("express");

const app = express();
app.use(express.json());

let users = [];

function generateToken(length = 16) {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let token = "";
  for (let i = 0; i < length; i++) {
    token += chars[Math.floor(Math.random() * chars.length)];
  }
  return token;
}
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
    const token = generateToken();
    foundUsername.token = token;
    res.json({
      message: "You are successfulyy signed in",
      token: token,
    });
  } else {
    return res.status(400).json({
      message: "Username password are wrong",
    });
  }
  console.log(users);
});

app.get("/me", (req, res) => {
  const token = req.headers.token;
  let foundToken = users.find((user) => user.token === token);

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
