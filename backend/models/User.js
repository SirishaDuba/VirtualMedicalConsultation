const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ["patient", "doctor", "pharmacist"],
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {            // hashed password
    type: String,
    required: true,
  },
  name: { type: String, default: "" },
});

module.exports = mongoose.model("User", userSchema);
