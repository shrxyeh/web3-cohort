const express = require("express");
const app = express();

let requestCount = 0;

function isOldEnoughMiddleware(req, res, next) {
  const age = Number(req.query.age);
  requestCount++;
  if (age >= 14) {
    next();
  } else {
    res.status(403).json({
      msg:
        "Sorry, you are not allowed to ride this and the total request count is " +
        requestCount,
    });
  }
}

app.get("/ride1", isOldEnoughMiddleware, (req, res) => {
  res.status(200).json({
    msg: `You are allowed to ride this and the total request count is ${requestCount}`,
  });
});

app.get("/ride2", isOldEnoughMiddleware, (req, res) => {
  res.status(200).json({
    msg: "You are allowed to ride this",
  });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
