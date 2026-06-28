const express = require("express");

const app = express();

function middleware(req, res, next) {
  console.log(`Method is ${req.method}`);
  console.log(`Url method is ${req.url}`);
  console.log(`Host is ${req.hostname}`);
  console.log(`Time is ${new Date()}`);
  next();
}

app.use(middleware);
app.get("/sum", function (req, res) {
  const a = req.query.a;
  const b = req.query.b;

  res.json({
    ans: a + b,
  });
});

app.get("/multiply", function (req, res) {
  const a = req.query.a;
  const b = req.query.b;
  res.json({
    ans: a * b,
  });
});

app.get("/divide", function (req, res) {
  const a = req.query.a;
  const b = req.query.b;
  res.json({
    ans: a / b,
  });
});

app.get("/subtract", function (req, res) {
  const a = req.query.a;
  const b = req.query.b;
  res.json({
    ans: a - b,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
