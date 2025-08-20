import express from "express";
import { body, validationResult } from "express-validator";
import Contact from "../models/Contact.js";
import { authenticateToken, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

// CREATE message (public)
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Invalid email"),
    body("message").isLength({ min: 10 }).withMessage("Message must be at least 10 characters long"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    try {
      const contact = new Contact(req.body);
      await contact.save();
      res.status(201).json(contact);
    } catch (err) {
      res.status(500).json({ error: "Server error", details: err.message });
    }
  }
);

// GET all messages (admin only)
router.get("/", [authenticateToken, requireAdmin], async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// UPDATE message status (admin)
router.put("/:id", [authenticateToken, requireAdmin], async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!contact) return res.status(404).json({ error: "Message not found" });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// DELETE message (admin only)
router.delete("/:id", [authenticateToken, requireAdmin], async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ error: "Message not found" });
    res.json({ message: "Message deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

export default router;
