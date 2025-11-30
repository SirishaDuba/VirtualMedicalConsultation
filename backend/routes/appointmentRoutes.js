// backend/routes/appointmentRoutes.js
const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// seed a few demo appointments if none exist
router.get("/seed", async (_req, res) => {
  const count = await Appointment.countDocuments();
  if (count === 0) {
    await Appointment.insertMany([
      {
        patientName: "John Doe",
        doctorName: "Dr. Smith",
        date: "2025-12-01",
        time: "10:00",
      },
      {
        patientName: "Jane Roe",
        doctorName: "Dr. Brown",
        date: "2025-12-02",
        time: "15:30",
      },
    ]);
  }
  res.json({ message: "Seeded" });
});

// list all appointments
router.get("/", async (_req, res) => {
  const list = await Appointment.find().sort({ date: 1, time: 1 });
  res.json(list);
});

// create appointment
router.post("/", async (req, res) => {
  try {
    const appt = await Appointment.create(req.body);
    res.status(201).json(appt);
  } catch (err) {
    res.status(400).json({ message: "Invalid data" });
  }
});

module.exports = router;
