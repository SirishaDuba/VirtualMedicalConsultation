const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// POST /api/messages  -> patient sends a message to doctors
router.post("/", async (req, res) => {
  try {
    const { fromEmail, body } = req.body;
    if (!fromEmail || !body) {
      return res.status(400).json({ message: "fromEmail and body are required" });
    }
    const msg = await Message.create({ fromEmail, body });
    res.status(201).json(msg);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/messages  -> doctor reads all messages
router.get("/", async (_req, res) => {
  const list = await Message.find().sort({ createdAt: -1 });
  res.json(list);
});

module.exports = router;
