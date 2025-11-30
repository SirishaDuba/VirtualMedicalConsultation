import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import SignInPage from "./pages/SignInPage.jsx";
import PatientDashboard from "./pages/PatientDashboard.jsx";
import DoctorDashboard from "./pages/DoctorDashboard.jsx";
import PharmacistDashboard from "./pages/PharmacistDashboard.jsx";

import PatientRecordsPage from "./pages/PatientRecordsPage.jsx";
import PatientConsultationsPage from "./pages/PatientConsultationsPage.jsx";
import PatientPrescriptionsPage from "./pages/PatientPrescriptionsPage.jsx";


const App = () => {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogout = () => {
    setCurrentUser(null);
    window.location.href = "/";
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/signin"
          element={<SignInPage setCurrentUser={setCurrentUser} />}
        />
        <Route
  path="/patient/*"
  element={
    currentUser?.role === "patient" ? (
      <PatientDashboard currentUser={currentUser} onLogout={handleLogout} />
    ) : (
      <Navigate to="/signin" />
    )
  }
/>

        <Route
  path="/doctor/*"
  element={
    currentUser?.role === "doctor"
      ? <DoctorDashboard currentUser={currentUser} onLogout={handleLogout} />
      : <Navigate to="/signin" />
  }
/>

        <Route
  path="/pharmacist/*"
  element={
    currentUser?.role === "pharmacist" ? (
      <PharmacistDashboard currentUser={currentUser} onLogout={handleLogout} />
    ) : (
      <Navigate to="/signin" />
    )
  }
/>

      </Routes>
    </BrowserRouter>
  );
};

export default App;
