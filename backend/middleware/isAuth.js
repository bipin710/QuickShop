import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    // 1. Get token from cookies
    const { token } = req.cookies;

    // 2. If no token, reject the request
    if (!token) {
      return res.status(401).json({ message: "Authentication token missing" });
    }

    // 3. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Extract user ID and attach to req
    req.userId = decoded.userId; // Assumes your token payload has `userId`

    // 5. Continue to the next middleware/controller
    next();
  } catch (error) {
    console.error("isAuth error:", error);

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid token" });
    }

    return res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

export default isAuth;
