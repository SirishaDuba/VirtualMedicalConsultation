const express = require("express");
const bcrypt = require("bcryptjs");
const router = express.Router();
const User = require("../models/User");

// POST /api/auth/signup  -> create user once
router.post("/signup", async (req, res) => {
  try {
    const { email, password, role, name } = req.body;
    if (!email || !password || !role) {
      return res
        .status(400)
        .json({ message: "Email, password and role are required" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hash,
      role,
      name: name || email.split("@")[0],
    });

    res.status(201).json({
      id: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/auth/signin  -> if user exists, check password; if not, create it
router.post("/signin", async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res
        .status(400)
        .json({ message: "Email, password and role are required" });
    }

    let user = await User.findOne({ email, role });

    if (!user) {
      // first time this email+role: create new user
      const hash = await bcrypt.hash(password, 10);
      user = await User.create({
        email,
        password: hash,
        role,
        name: email.split("@")[0],
      });
      return res.status(201).json({
        id: user._id,
        email: user.email,
        role: user.role,
        name: user.name,
        created: true,
      });
    }

    // user exists: check password
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({
      id: user._id,
      email: user.email,
      role: user.role,
      name: user.name,
      created: false,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
