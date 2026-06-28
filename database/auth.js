JWT_SECRET = "HELLOWORLDSECRET";
const jwt = require("jsonwebtoken");

function auth(req, res, next) {
  try {
    const token = req.headers.token;
    const decodedData = jwt.verify(token, JWT_SECRET);
    req.userId = decodedData.id;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or missing token" });
  }
}

module.exports = {
  auth,
  JWT_SECRET,
};
