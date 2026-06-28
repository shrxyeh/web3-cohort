const { Router } = require("express");
const { adminModel } = require("../database/db.js");

const adminRouter = Router();
adminRouter.post("/signup", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});
adminRouter.post("/signin", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});
adminRouter.post("/", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});
adminRouter.put("/", (req, res) => {
  res.json({
    msg: "User signed up successfully",
  });
});

adminRouter.get("/bulk", (req, res) => {
  res.json({
    msg: "Admin created successfully",
  });
});

module.exports = {
  adminRouter: adminRouter,
};
