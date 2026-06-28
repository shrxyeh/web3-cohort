const { JWT_SECRET } = require("../config");
const jwt = require("jsonwebtoken");

function userMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ msg: "Authorization header missing or malformed" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decodedValue = jwt.verify(token, JWT_SECRET);

    // Save full decoded object for access in routes
    req.user = decodedValue;
    next();
  } catch (error) {
    return res.status(403).json({ msg: "Invalid or expired token" });
  }
}

module.exports = userMiddleware;
