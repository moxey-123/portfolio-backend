const express = require("express");
const router = express.Router();
const Skill = require("../models/Skill");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// 🔓 PUBLIC — Get all skills
router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find().sort({ createdAt: -1 });
    res.json(skills);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔒 ADMIN — Create skill
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    const skill = await Skill.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json(skill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔒 ADMIN — Update skill
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(skill);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔒 ADMIN — Delete skill
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    await Skill.findByIdAndDelete(req.params.id);
    res.json({ message: "Skill deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
