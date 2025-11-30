import React, { useState } from "react";
import { sendPatientMessage } from "../api";

const PatientMessagesPage = ({patientEmail}) => {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([
    { from: "Doctor", body: "Your lab results look good." },
  ]);

  const sendMessage = async() => {
    if (!text.trim()) return;
    await sendPatientMessage(patientEmail || "unknown@patient.com", text.trim());
    setMessages([...messages, { from: "You", body: text.trim() }]);
    setText("");
  };

  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Messages</h3>
      <div
        style={{
          maxHeight: 160,
          overflowY: "auto",
          padding: 8,
          marginBottom: 10,
          borderRadius: 10,
          background: "rgba(15,23,42,0.5)",
        }}
      >
        {messages.map((m, idx) => (
          <div key={idx} style={{ marginBottom: 6, fontSize: 14 }}>
            <strong>{m.from}:</strong> {m.body}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          type="text"
          placeholder="Type a message to your doctor..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            flex: 1,
            padding: "8px 10px",
            borderRadius: 999,
            border: "1px solid #d1d5db",
            fontSize: 14,
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            border: "none",
            background: "#10b981",
            color: "#fff",
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          Send
        </button>
      </div>
    </>
  );
};

export default PatientMessagesPage;
