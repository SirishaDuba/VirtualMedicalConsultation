import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../components/GradientLayout.css";
import { signIn, signUp } from "../api";

const SignInPage = ({ setCurrentUser }) => {
  const [activeTab, setActiveTab] = useState("email");
  const [role, setRole] = useState("patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // read ?role from URL when coming from landing buttons
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const r = params.get("role");
    if (r === "doctor" || r === "pharmacist" || r === "patient") {
      setRole(r);
    }
  }, [location.search]);

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    alert("Please enter email and password.");
    return;
  }

  setLoading(true);
  try {
    const user = await signIn(email, password, role);

    if (user.created) {
      alert("Account created and signed in.");
    }

    setCurrentUser(user);

    if (user.role === "patient") navigate("/patient");
    else if (user.role === "doctor") navigate("/doctor");
    else navigate("/pharmacist");
  } catch (err) {
    const msg =
      err.response?.data?.message ||
      "Sign-in failed. Check email, password, and role.";
    alert(msg);
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="page-gradient">
      <Navbar showSignIn={false} />
      <div className="center-container" style={{ maxWidth: 480 }}>
        <h2 style={{ textAlign: "center", marginBottom: 16 }}>MediCare Virtual</h2>
        <p style={{ textAlign: "center", marginBottom: 28 }}>
          Sign in to access your healthcare portal
        </p>

        <div
          style={{
            background: "#f9fafb",
            borderRadius: 22,
            padding: 28,
            boxShadow: "0 20px 35px rgba(15,23,42,0.25)",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 6,
              marginBottom: 18,
            }}
          >
            {["email", "phone", "google"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "10px 0",
                  borderRadius: 999,
                  border: "none",
                  fontSize: 14,
                  cursor: "pointer",
                  background: activeTab === tab ? "#4f46e5" : "#e5e7eb",
                  color: activeTab === tab ? "#fff" : "#4b5563",
                }}
              >
                {tab === "email" ? "Email" : tab === "phone" ? "Phone" : "Google"}
              </button>
            ))}
          </div>

          <div
            style={{
              textAlign: "center",
              fontSize: 12,
              textTransform: "uppercase",
              color: "#9ca3af",
              marginBottom: 14,
            }}
          >
            or continue with email
          </div>

          <form onSubmit={handleSubmit}>
            <label style={{ fontSize: 13, color: "#4b5563" }}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                marginTop: 4,
                marginBottom: 14,
                padding: "10px 12px",
                borderRadius: 10,
                border: "1px solid #d1d5db",
                fontSize: 14,
              }}
            />

            <label style={{ fontSize: 13, color: "#4b5563" }}>Password</label>
            <input
  type="password"
  placeholder="Enter your password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  style={{
    width: "100%",
    marginTop: 4,
    marginBottom: 18,
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    fontSize: 14,
  }}
/>


            <div style={{ fontSize: 13, marginBottom: 14 }}>
              Sign in as:{" "}
              <button
                type="button"
                onClick={() => setRole("patient")}
                style={{
                  background: "none",
                  border: "none",
                  color: role === "patient" ? "#4f46e5" : "#6b7280",
                  cursor: "pointer",
                  marginRight: 8,
                }}
              >
                Patient
              </button>
              |
              <button
                type="button"
                onClick={() => setRole("doctor")}
                style={{
                  background: "none",
                  border: "none",
                  color: role === "doctor" ? "#4f46e5" : "#6b7280",
                  cursor: "pointer",
                  margin: "0 8px",
                }}
              >
                Doctor
              </button>
              |
              <button
                type="button"
                onClick={() => setRole("pharmacist")}
                style={{
                  background: "none",
                  border: "none",
                  color: role === "pharmacist" ? "#4f46e5" : "#6b7280",
                  cursor: "pointer",
                  marginLeft: 8,
                }}
              >
                Pharmacist
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "11px 0",
                borderRadius: 12,
                border: "none",
                background: "#10b981",
                color: "#fff",
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              {loading ? "Signing in..." : `Sign In as ${role.charAt(0).toUpperCase() + role.slice(1)}`}
            </button>
          </form>
        </div>

        <div
          style={{
            marginTop: 16,
            textAlign: "center",
            fontSize: 12,
            color: "#e5e7eb",
          }}
        >
          Manage cookies or opt out of our healthcare portal. End‑to‑end encrypted.
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
