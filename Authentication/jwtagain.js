const express = require("express");
const jwt = require("jsonwebtoken");
const JWT_SECRET = "SHREYASHNAIK";
const app = express();

app.use(express.json());

let users = [];

app.post("/signup", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  users.push({
    username: username,
    password: password,
  });

  res.send({
    message: "You are signed up successfully",
  });
});
app.post("/signin", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const foundUserName = users.find(
    (user) => user.username === username && user.password === password
  );

  if (foundUserName) {
    const token = jwt.sign(
      {
        username: username,
      },
      JWT_SECRET
    );
    res.json({
      message: "You are successfully signed in",
      token: token,
    });
  } else {
    return res.status(400).json({
      message: "Username or password is wrong",
    });
  }
});

app.get("/me", (req, res) => {
  const token = req.headers.token;
  const decodedData = jwt.verify(token, JWT_SECRET);

  const foundUser = users.find(
    (user) => user.username === decodedData.username
  );

  if (foundUser) {
    res.json({
      username: foundUser.username,
      //   password: foundUser.password,
    });
  } else {
    res.status(400).json({
      message: "User not found",
    });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
