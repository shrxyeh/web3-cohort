const express = require("express");
const app = express();

let requestCount = 0;

function requestCounter(req, res, next) {
  requestCount++;
  console.log(`Request Count: ${requestCount}`);
  next();
}

// app.use(requestCount);
app.get("/add/:firstArg/:secondArg", requestCounter, (req, res) => {
  const a = parseFloat(req.params.firstArg);
  const b = parseFloat(req.params.secondArg);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  res.json({ Answer: a + b });
});

app.get("/multiply", requestCounter, (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  res.json({ Answer: a * b });
});

app.get("/divide", requestCounter, (req, res) => {
  const a = parseFloat(req.query.a);
  const b = parseFloat(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: "Invalid input" });
  }
  if (b === 0) {
    return res.status(400).json({ error: "Cannot divide by zero" });
  }

  res.json({ Answer: a / b });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
