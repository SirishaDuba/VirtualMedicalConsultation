// frontend/src/components/DashboardCard.jsx
import React from "react";

const DashboardCard = ({ index, title, description, onClick }) => {
  return (
    <div className="portal-card">
      <span className="badge">{index}</span>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      <button className="btn-green" onClick={onClick}>
        Access
      </button>
    </div>
  );
};

export default DashboardCard;
