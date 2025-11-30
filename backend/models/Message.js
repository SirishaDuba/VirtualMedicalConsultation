const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    fromEmail: { type: String, required: true },
    toRole: { type: String, enum: ["doctor"], default: "doctor" },
    body: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);
