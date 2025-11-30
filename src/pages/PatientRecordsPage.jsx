import React from "react";

const PatientRecordsPage = () => {
  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Medical records</h3>
      
      <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
        <li>2025-01-10 – General checkup – Normal.</li>
        <li>2025-03-05 – Blood test – Vitamin D deficiency.</li>
      </ul>
    </>
  );
};

export default PatientRecordsPage;
