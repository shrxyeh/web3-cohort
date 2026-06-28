const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

// Middleware for handling admin auth
function adminMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ msg: "Authorization header missing or malformed" });
  }

  const jwtToken = authHeader.split(" ")[1];

  try {
    const decodedValue = jwt.verify(jwtToken, JWT_SECRET);

    if (decodedValue.username) {
      req.user = decodedValue; // attach decoded payload for later use
      next();
    } else {
      res.status(403).json({ msg: "You are not authenticated" });
    }
  } catch (e) {
    res.status(403).json({ msg: "Invalid or expired token" });
  }
}

module.exports = adminMiddleware;
