const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// 🔓 PUBLIC — Get all projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔒 ADMIN — Create project
router.post("/", verifyToken, isAdmin, async (req, res) => {
  try {
    const project = await Project.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔒 ADMIN — Update project
router.put("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(project);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 🔒 ADMIN — Delete project
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
