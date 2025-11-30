// frontend/src/pages/LandingPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../components/GradientLayout.css";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="page-gradient">
      <Navbar />
      <div className="center-container">
        <div style={{ display: "flex", alignItems: "center", gap: 80 }}>
          <div>
            <h1 style={{ fontSize: 40, fontWeight: 700, marginBottom: 16 }}>
              Virtual Healthcare at Your Fingertips
            </h1>
            <p style={{ maxWidth: 460, fontSize: 16, color: "#e5e7eb" }}>
              Connect with healthcare professionals from the comfort of your home.
              Book appointments, receive consultations, and manage your health records seamlessly.
            </p>
            <div style={{ marginTop: 28, display: "flex", gap: 14 }}>
              <button
                className="quick-pill primary"
                onClick={() => navigate("/signin?role=patient")}
              >
                Enter as Patient
              </button>
              <button
                className="quick-pill secondary"
                onClick={() => navigate("/signin?role=doctor")}
              >
                Enter as Doctor
              </button>
              <button
                className="quick-pill secondary"
                onClick={() => navigate("/signin?role=pharmacist")}
              >
                Enter as Pharmacist
              </button>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 18,
              background: "rgba(15,23,42,0.4)",
              padding: 24,
              borderRadius: 24,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 24,
                background: "#f9fafb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 40,
              }}
            >
              🧑‍⚕️
            </div>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 24,
                background: "#e0ecff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
              }}
            >
              👤
            </div>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 24,
                background: "#fee2e2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
              }}
            >
              💊
            </div>
          </div>
        </div>

        <section id="features" style={{ marginTop: 80 }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, textAlign: "center", marginBottom: 32 }}>
            Our Healthcare Services
          </h2>
          <div className="card-grid card-grid-2" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
            <div className="portal-card">
              <h3>Patient Portal</h3>
              <p>
                Book appointments, access medical records, and receive virtual consultations with
                healthcare professionals.
              </p>
            </div>
            <div className="portal-card">
              <h3>Doctor Dashboard</h3>
              <p>Conduct consultations, manage patient records, and provide e‑prescriptions securely.</p>
            </div>
            <div className="portal-card">
              <h3>Pharmacist Panel</h3>
              <p>Manage prescriptions, track orders, and provide medication information to patients.</p>
            </div>
          </div>
        </section>

        <section id="about" className="footer">
          <div>© 2024 MediCare Virtual. All rights reserved.</div>
          <div>End‑to‑end encrypted healthcare portal.</div>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;
