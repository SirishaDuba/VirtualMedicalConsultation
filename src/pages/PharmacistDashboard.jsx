// frontend/src/pages/PharmacistDashboard.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import QuickActions from "../components/QuickActions";
import "../components/GradientLayout.css";
import { getAppointments } from "../api";


const PharmacistDashboard = ({ currentUser, onLogout }) => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const list = await getAppointments();
      setAppointments(list);
    };
    load();
  }, []);
  return (
    <div className="page-gradient">
      <Navbar currentRole={currentUser?.role} onLogout={onLogout} />
      <div className="center-container">
        <h2 style={{ textAlign: "center", fontSize: 28, marginBottom: 6 }}>Pharmacist Panel</h2>
        <p style={{ textAlign: "center", color: "#e5e7eb" }}>
          Welcome to your healthcare portal
        </p>

        <div className="card-grid card-grid-2">
  <DashboardCard
    index={1}
    title="Manage prescriptions"
    description="Approve and fulfill prescriptions."
    onClick={() => navigate("prescriptions")}
  />
  <DashboardCard
    index={2}
    title="Track medication orders"
    description="Monitor pickup and delivery status."
    onClick={() => navigate("orders")}
  />
  <DashboardCard
    index={3}
    title="Provide medication information"
    description="Share dosage and interaction details."
    onClick={() => navigate("info")}
  />
  <DashboardCard
    index={4}
    title="Coordinate with doctors"
    description="Clarify prescriptions with prescribers."
    onClick={() => navigate("coordination")}
  />
</div>


        <QuickActions
  onSchedule={() => navigate("orders")}
  onMessages={() => navigate("coordination")}
  onRecords={() => navigate("prescriptions")}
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
      element={<PharmacistOrdersToday appointments={appointments} />}
    />
    <Route
      path="orders"
      element={<PharmacistOrdersToday appointments={appointments} />}
    />
    <Route path="prescriptions" element={<PharmacistPrescriptionsPage />} />
    <Route path="info" element={<PharmacistInfoPage />} />
    <Route path="coordination" element={<PharmacistCoordinationPage />} />
  </Routes>
</div>

      </div>
    </div>
  );
};

const PharmacistOrdersToday = ({ appointments }) => {
  const today = new Date().toISOString().slice(0, 10);
  const todays = appointments.filter((a) => a.date === today);

  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Today&apos;s pickup orders</h3>
      <p style={{ fontSize: 14 }}>Orders for today: {todays.length}</p>
      {todays.length === 0 ? (
        <p style={{ fontSize: 14 }}>No pickups scheduled for today.</p>
      ) : (
        <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
          {todays.map((a) => (
            <li key={a._id || a.id}>
              {a.time} – {a.patientName} – Prescription from {a.doctorName}
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

const PharmacistPrescriptionsPage = () => {
  const prescriptions = [
    { patient: "John Doe", drug: "Metformin 500mg", status: "Ready" },
    { patient: "Jane Roe", drug: "Amlodipine 5mg", status: "Dispensed" },
  ];
  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Prescription queue</h3>
      <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
        {prescriptions.map((p, idx) => (
          <li key={idx}>
            {p.patient} – {p.drug} – {p.status}
          </li>
        ))}
      </ul>
    </>
  );
};

const PharmacistInfoPage = () => (
  <>
    <h3 style={{ marginBottom: 8 }}>Medication information</h3>
    <p style={{ fontSize: 14 }}>
      Provide patients with dosage guidance and interaction warnings.
    </p>
    <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
      <li>Metformin – Take with food to reduce stomach upset.</li>
      <li>Ibuprofen – Avoid with other NSAIDs or blood thinners.</li>
    </ul>
  </>
);

const PharmacistCoordinationPage = () => (
  <>
    <h3 style={{ marginBottom: 8 }}>Coordination with doctors</h3>
    <p style={{ fontSize: 14 }}>
      List prescriptions that need clarification from prescribers.
    </p>
    <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
      <li>John Doe – Dosage missing for Metformin 500mg.</li>
      <li>Jane Roe – Duplicate ACE inhibitor prescription.</li>
    </ul>
  </>
);

export default PharmacistDashboard;
