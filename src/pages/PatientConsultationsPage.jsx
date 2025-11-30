import React from "react";

const PatientConsultationsPage = () => {
  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Virtual consultations</h3>
      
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
        onClick={() => alert("Here you would open a video call.")}
      >
        Start consultation
      </button>
    </>
  );
};

export default PatientConsultationsPage;
