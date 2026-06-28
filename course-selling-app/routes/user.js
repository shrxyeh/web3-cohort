const { Router } = require("express");
const { userModel } = require("../database/db.js");

const userRouter = Router();

userRouter.post("/signup", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});
userRouter.post("/signin", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});
userRouter.get("/purchases", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});

module.exports = {
  userRouter: userRouter,
};
