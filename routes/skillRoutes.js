import express from "express";
import { body, validationResult } from "express-validator";
import Skill from "../models/Skill.js";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// GET all skills (public)
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ createdAt: -1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// CREATE skill (admin only)
router.post(
  "/",
  [
    authenticateToken,
    requireAdmin,
    body("name").notEmpty(),
    body("iconUrl").notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const skill = new Skill(req.body);
      await skill.save();
      res.status(201).json(skill);
    } catch (err) {
      res.status(500).json({ error: "Server error", details: err.message });
    }
  }
);

// UPDATE skill (admin only)
router.put("/:id", [authenticateToken, requireAdmin], async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!skill) return res.status(404).json({ error: "Skill not found" });
    res.json(skill);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// DELETE skill (admin only)
router.delete("/:id", [authenticateToken, requireAdmin], async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) return res.status(404).json({ error: "Skill not found" });
    res.json({ message: "Skill deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

export default router;
