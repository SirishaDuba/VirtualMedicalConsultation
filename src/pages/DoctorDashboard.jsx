// frontend/src/pages/DoctorDashboard.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import QuickActions from "../components/QuickActions";
import "../components/GradientLayout.css";


import { getAppointments, getDoctorMessages } from "../api";



const DoctorDashboard = ({ currentUser, onLogout }) => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAppointments().then(setAppointments);
  }, []);

  return (
    <div className="page-gradient">
      <Navbar currentRole={currentUser?.role} onLogout={onLogout} />
      <div className="center-container">
        <h2 style={{ textAlign: "center", fontSize: 28, marginBottom: 6 }}>Doctor Dashboard</h2>
        <p style={{ textAlign: "center", color: "#e5e7eb" }}>
          Welcome to your healthcare portal
        </p>

        <div className="card-grid card-grid-2">
          <div className="card-grid card-grid-2">
  <DashboardCard
    index={1}
    title="Conduct virtual consultations"
    description="Join video calls with patients."
    onClick={() => navigate("consultations")}
  />
  <DashboardCard
    index={2}
    title="Manage patient records"
    description="Review and update patient history."
    onClick={() => navigate("records")}
  />
  <DashboardCard
    index={3}
    title="Provide e‑prescriptions"
    description="Send prescriptions directly to pharmacies."
    onClick={() => navigate("prescriptions")}
  />
  <DashboardCard
    index={4}
    title="View appointment schedule"
    description="See your upcoming appointments."
    onClick={() => navigate("schedule")}
  />
</div>

        </div>

        <QuickActions
  onSchedule={() => navigate("schedule")}
  onMessages={() => navigate("messages")}
  onRecords={() => navigate("records")}
/>



        <div
  style={{
    marginTop: 32,
    background: "rgba(15,23,42,0.35)",
    borderRadius: 18,
    padding: 18,
  }}
>
  <Routes>
    <Route
      path="/"
      element={<DoctorScheduleView appointments={appointments} />}
    />
    <Route
      path="schedule"
      element={<DoctorScheduleView appointments={appointments} />}
    />
    <Route path="consultations" element={<DoctorConsultationsPage appointments={appointments} />} />
    <Route path="records" element={<DoctorRecordsPage />} />
    <Route path="prescriptions" element={<DoctorPrescriptionsPage />} />
    <Route path="messages" element={<DoctorMessagesPage />} />

  </Routes>
</div>

      </div>
    </div>
  );
};

const DoctorScheduleView = ({ appointments }) => (
  <>
    <h3 style={{ marginBottom: 8 }}>Today&apos;s schedule</h3>
    {appointments.length === 0 ? (
      <p style={{ fontSize: 14 }}>No appointments today.</p>
    ) : (
      <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
        {appointments.map((a) => (
          <li key={a._id || a.id}>
            {a.date} at {a.time} – {a.patientName}
          </li>
        ))}
      </ul>
    )}
  </>
);

const DoctorConsultationsPage = ({ appointments }) => {
  const today = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
  const todaysAppts = appointments.filter((a) => a.date === today);

  const handleStart = () => {
    if (todaysAppts.length === 0) {
      alert("No patients scheduled for today.");
      return;
    }

    const summary = todaysAppts
      .map(
        (a, idx) =>
          `${idx + 1}. ${a.time} – ${a.patientName} (with ${a.doctorName})`
      )
      .join("\n");

    alert(
      `You have ${todaysAppts.length} patient(s) to consult today:\n\n` +
        summary
    );
  };

  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Virtual consultations</h3>
      <p style={{ fontSize: 14 }}>
        Patients scheduled for today: {todaysAppts.length}
      </p>
      <button
        style={{
          padding: "8px 18px",
          borderRadius: 999,
          border: "none",
          background: "#10b981",
          color: "#fff",
          cursor: "pointer",
          fontSize: 14,
        }}
        onClick={handleStart}
      >
        Start consultation
      </button>
    </>
  );
};

const DoctorRecordsPage = () => (
  <>
    <h3 style={{ marginBottom: 8 }}>Patient records</h3>
    
    <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
      <li>John Doe – Diabetes management – Last visit: 2025-03-05</li>
      <li>Jane Roe – Hypertension – Last visit: 2025-02-18</li>
    </ul>
  </>
);

const DoctorPrescriptionsPage = () => (
  <>
    <h3 style={{ marginBottom: 8 }}>E‑prescriptions</h3>
    
    <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
      <li>Metformin 500mg – John Doe – Sent to City Pharmacy.</li>
      <li>Amlodipine 5mg – Jane Roe – Sent to HealthPlus Pharmacy.</li>
    </ul>
  </>
);

const DoctorMessagesPage = () => {
  const [messages, setMessages] = React.useState([]);

  React.useEffect(() => {
    getDoctorMessages().then(setMessages).catch(() => {
      setMessages([]);
    });
  }, []);

  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Messages from patients</h3>
      {messages.length === 0 ? (
        <p style={{ fontSize: 14 }}>No messages yet.</p>
      ) : (
        <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
          {messages.map((m) => (
            <li key={m._id} style={{ marginBottom: 6 }}>
              <strong>{m.fromEmail}</strong>
              <div style={{ fontSize: 13, color: "#e5e7eb" }}>{m.body}</div>
              <div style={{ fontSize: 12, color: "#9ca3af" }}>
                {new Date(m.createdAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};


export default DoctorDashboard;
