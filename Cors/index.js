const express = require("express");
const cors = require("cors"); // import cors
const app = express();

app.use(cors()); // enable cors
app.use(express.json());

app.post("/sum", function (req, res) {
  const a = Number(req.body.a);
  const b = Number(req.body.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: "Both inputs must be numbers" });
  }

  res.json({
    ans: a + b,
  });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
