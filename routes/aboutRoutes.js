import express from "express";
import { body, validationResult }from "express-validator";
import About from "../models/About.js";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// GET about info (public)
router.get("/", async (req, res) => {
  try {
    const about = await About.findOne();
    res.json(about || {});
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// UPDATE about info (admin only)
router.put(
  "/",
  [
    authenticateToken,
    requireAdmin,
    body("bio").isLength({ min: 10 }).withMessage("Bio must be at least 10 characters long"),
    body("interests").isArray({ min: 1 }).withMessage("Interests must contain at least 1 item"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
     if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    try {
      const about = await About.findOneAndUpdate({}, req.body, {
        new: true,
        upsert: true,
      });
      res.json(about);
    } catch (err) {
      res.status(500).json({ error: "Server error", details: err.message });
    }
  }
);

export default router;
