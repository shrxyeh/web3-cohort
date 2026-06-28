const { Router } = require("express");
const { courseModel } = require("../database/db.js");

const courseRouter = Router();

courseRouter.post("/purchase", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});
courseRouter.get("/preview", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});

module.exports = {
  courseRouter: courseRouter,
};
