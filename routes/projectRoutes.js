import express from "express";
import { body, validationResult } from "express-validator";
import Project from "../models/Project.js";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();
console.log("✅ projectRoutes loaded");


// GET all projects (public)
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// GET one project by id
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// CREATE project (admin only)
router.post(
  "/",
  [
    authenticateToken,
    requireAdmin,
    body("title").notEmpty(),
    body("description").notEmpty(),
    body("techStack").isArray({ min: 1 }),
    body("github").isURL(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const project = new Project({
        ...req.body,
        user: req.user.userId, // 👈 attach logged-in userId
      });
      await project.save();
      res.status(201).json(project);
    } catch (err) {
      res.status(500).json({ error: "Server error", details: err.message });
    }
  }
);

// UPDATE project (admin only)
router.put("/:id", [authenticateToken, requireAdmin], async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// DELETE project (admin only)
router.delete("/:id", [authenticateToken, requireAdmin], async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

export default router;
