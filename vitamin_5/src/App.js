import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.js";
import Home from "./pages/Home/Home";
import NotHome from "./pages/NotHome/NotHome";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Landing page (first screenshot) */}
        <Route
          path="/"
          element={
            <h1 style={{ textAlign: "center", marginTop: "3rem" }}>
              My Website Yay!
            </h1>
          }
        />

        {/* Required pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/nothome" element={<NotHome />} />

        {/* Fallback: redirect unknown routes to "/" */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;
