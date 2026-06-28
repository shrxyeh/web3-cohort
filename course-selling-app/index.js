const express = require("express");
const mongoose = require("mongoose");
const app = express();
const { userRouter } = require("./routes/user.js");
const { courseRouter } = require("./routes/course.js");
const { adminRouter } = require("./routes/admin.js");

const port = 3000;
app.use(express.json());

app.use("/user", userRouter);
app.use("/course", courseRouter);
app.use("/admin", adminRouter);

async function main() {
  await mongoose.connect(
    "mongodb+srv://shreyashnaik:od5YZkKF5jN07aIK@cluster0.msxme1v.mongodb.net/course-selling-app"
  );
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}
main();
