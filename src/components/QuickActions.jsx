// QuickActions.jsx
import React from "react";

const QuickActions = ({
  onSchedule,
  onMessages,
  onRecords,
  primaryLabel = "Schedule Appointment",
}) => {
  return (
    <div className="quick-actions">
      <button className="quick-pill primary" onClick={onSchedule}>
        {primaryLabel}
      </button>
      <button className="quick-pill secondary" onClick={onMessages}>
        View Messages
      </button>
      <button className="quick-pill secondary" onClick={onRecords}>
        Medical Records
      </button>
    </div>
  );
};

export default QuickActions;
