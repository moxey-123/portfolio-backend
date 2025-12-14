const express = require("express");
const router = express.Router();
const Message = require("../models/Message");


// POST a message (public)
router.post("/", async (req, res) => {
  try {
    console.log("Incoming message:", req.body); // 🔹 Debug log

    // Validate required fields manually
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are required." });
    }

    // Create message in DB
    const newMessage = await Message.create({
      name,
      email,
      subject: subject || "",
      message,
    });

    console.log("Message saved ✅", newMessage);
    res.status(201).json(newMessage);
  } catch (err) {
    console.error("POST /api/messages error:", err.message); // 🔹 Full error
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET all messages (admin only)
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    console.error("GET /api/messages error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// DELETE a message (admin only)
router.delete("/:id", async (req, res) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted" });
  } catch (err) {
    console.error("DELETE /api/messages error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
