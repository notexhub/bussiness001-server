const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  let token = req.cookies.token;

  // Also check Authorization header for Bearer token (needed for extension)
  const authHeader = req.headers.authorization;
  if (!token && authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  // Fallback to query parameter for navigator.sendBeacon requests
  if (!token && req.query && req.query.token) {
    token = req.query.token;
  }

  console.log("[Auth Middleware] Token exists:", !!token);

  if (!token) {
    console.warn("[Auth Middleware] Access denied: No token found.");
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "default_secret");
    console.log("[Auth Middleware] Token verified for user:", decoded.id || decoded._id);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("[Auth Middleware] Token verification failed:", error.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = auth;
