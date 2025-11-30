// frontend/src/pages/PatientDashboard.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import QuickActions from "../components/QuickActions";
import "../components/GradientLayout.css";
import { getAppointments, createAppointment } from "../api";
import PatientRecordsPage from "./PatientRecordsPage.jsx";
import PatientConsultationsPage from "./PatientConsultationsPage.jsx";
import PatientPrescriptionsPage from "./PatientPrescriptionsPage.jsx";
import PatientMessagesPage from "./PatientMessagesPage.jsx";




const PatientDashboard = ({ currentUser, onLogout }) => {
  
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  const loadAppointments = async () => {
    const list = await getAppointments();
    setAppointments(list);
  };

  useEffect(() => {
    loadAppointments();
  }, []);

 const handleBook = async () => {
  const name = prompt("Enter your name for the appointment:");
  const today = new Date().toISOString().slice(0, 10);

await createAppointment({
  patientName: name,
  doctorName: "Dr. Smith",
  date: today,
  time: "09:30",
});

  if (!name) return;

  await createAppointment({
    patientName: name,
    doctorName: "Dr. Smith",
    date: "2025-12-05",
    time: "09:30",
  });

  // reload list from backend so the new one appears
  loadAppointments();
};


  return (
    <div className="page-gradient">
      <Navbar currentRole={currentUser?.role} onLogout={onLogout} />
      <div className="center-container">
        <h2 style={{ textAlign: "center", fontSize: 28, marginBottom: 6 }}>Patient Portal</h2>
        <p style={{ textAlign: "center", color: "#e5e7eb" }}>
          Welcome to your healthcare portal
        </p>

        <div className="card-grid card-grid-2">
          <DashboardCard
  index={1}
  title="Book appointments"
  onClick={() => navigate("appointments")}   // was handleBook or alert
  description="Schedule virtual visits with your doctor."
/>

<DashboardCard
  index={2}
  title="Access medical records"
  onClick={() => navigate("records")}
  description="View lab results and visit summaries."
/>

<DashboardCard
  index={3}
  title="Receive virtual consultations"
  onClick={() => navigate("consultations")}
  description="Connect securely with your provider."
/>

<DashboardCard
  index={4}
  title="View prescription history"
  onClick={() => navigate("prescriptions")}
  description="Track your past and current medications."
/>

        </div>

        <QuickActions
  onSchedule={handleBook}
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
    {/* default view when URL is /patient */}
    <Route
      path="/"
      

      element={
        <>
          <h3 style={{ marginBottom: 8 }}>Upcoming appointments</h3>
          {appointments.length === 0 ? (
            <p style={{ fontSize: 14 }}>No appointments scheduled yet.</p>
          ) : (
            <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
              {appointments.map((a) => (
                <li key={a._id || a.id}>
                  {a.date} at {a.time} – {a.patientName} with {a.doctorName} ({a.status})
                </li>
              ))}
            </ul>
          )}
        </>
      }
    />

    {/* when you click "Book appointments" */}
    <Route
      path="appointments"
      element={<PatientAppointmentsView appointments={appointments} />}
    />
    <Route
  path="messages"
  element={<PatientMessagesPage patientEmail={currentUser?.email} />}
/>


    {/* these three are the simple text pages you will create */}
    <Route path="records" element={<PatientRecordsPage />} />
    <Route path="consultations" element={<PatientConsultationsPage />} />
    <Route path="prescriptions" element={<PatientPrescriptionsPage />} />
    <Route path="messages" element={<PatientMessagesPage />} />
  </Routes>
</div>

      </div>
    </div>
  );
};


const PatientAppointmentsView = ({ appointments }) => (
  <>
    <h3 style={{ marginBottom: 8 }}>All appointments</h3>
    {appointments.length === 0 ? (
      <p style={{ fontSize: 14 }}>No appointments yet.</p>
    ) : (
      <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
        {appointments.map((a) => (
          <li key={a._id || a.id}>
            {a.date} at {a.time} – {a.patientName} with {a.doctorName} ({a.status})
          </li>
        ))}
      </ul>
    )}
  </>
);

export default PatientDashboard;
