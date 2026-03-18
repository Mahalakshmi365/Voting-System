import jwt from 'jsonwebtoken';
import 'dotenv/config';

const verifyToken = (req, res, next) => {

  const authHeader = req.headers.authorization;

  // Check if Authorization header exists
  if (authHeader && authHeader.startsWith('Bearer ')) {

    const token = authHeader.split(' ')[1];

    try {

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Store voter details in request
      req.voter = decoded;

      next();

} catch (error) {
  console.log("JWT Error:", error.message); // This will tell you if it's "jwt expired" or "invalid signature"
  return res.status(401).json({
    message: "Invalid or expired token",
    error: error.message // Only do this during development!
  });
}

  } else {

    return res.status(401).json({
      message: "Access denied. No token provided."
    });

  }
};

export { verifyToken };