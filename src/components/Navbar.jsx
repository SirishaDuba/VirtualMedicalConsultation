// frontend/src/components/Navbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ showSignIn = true, currentRole, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav
      style={{
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 40px",
        background: "#ffffff",
        boxShadow: "0 1px 3px rgba(15,23,42,0.08)",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        <span role="img" aria-label="logo">
          🩺
        </span>
        <span style={{ fontWeight: 600, fontSize: 18 }}>MediCare Virtual</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <a href="#features" style={{ color: "#4b5563", textDecoration: "none" }}>
          Features
        </a>
        <a href="#about" style={{ color: "#4b5563", textDecoration: "none" }}>
          About
        </a>
        {currentRole && (
          <span style={{ fontSize: 14, color: "#6b7280" }}>
            Logged in as: <strong>{currentRole}</strong>
          </span>
        )}
        {showSignIn && !currentRole && (
          <button
            onClick={() => navigate("/signin")}
            style={{
              padding: "8px 20px",
              borderRadius: 999,
              border: "none",
              background: "#4f46e5",
              color: "#fff",
              cursor: "pointer",
              fontSize: 14,
            }}
          >
            Sign In
          </button>
        )}
        {currentRole && (
          <button
            onClick={onLogout}
            style={{
              padding: "8px 16px",
              borderRadius: 999,
              border: "none",
              background: "#ef4444",
              color: "#fff",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
