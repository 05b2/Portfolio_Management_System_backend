import express from "express";
import { body, validationResult } from "express-validator";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import User from "../models/User.js";  // adjust path if needed

const router = express.Router();

// LOGIN with ENV admin
router.post(
  "/login",
  [
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 6 })
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      

      const { email, password } = req.body;
      
      // Check against ENV
      if (email !== process.env.ADMIN_EMAIL) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Compare password with hash or plain
      const isValid = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // 1. Find user
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ error: "User not found" });
      }
      const token = jwt.sign(
        { userId: user._id, email: user.email, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          email: user.email,
          role: user.role
        }
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  }
);

// VERIFY TOKEN
router.get("/verify", (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: "No token" });

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    res.json({ success: true, user: decoded });
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
});

export default router;
