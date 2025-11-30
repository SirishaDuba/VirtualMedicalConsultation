import React from "react";

const PatientPrescriptionsPage = () => {
  return (
    <>
      <h3 style={{ marginBottom: 8 }}>Prescription history</h3>
      
      <ul style={{ fontSize: 14, margin: 0, paddingLeft: 18 }}>
        <li>Metformin 500mg – Twice daily – Active.</li>
        <li>Vitamin D3 1000 IU – Once daily – Completed.</li>
      </ul>
    </>
  );
};

export default PatientPrescriptionsPage;
