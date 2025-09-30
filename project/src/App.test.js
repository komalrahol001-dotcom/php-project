import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./components/HomePage";
import PropertyDetails from "./components/PropertyDetails"; // Isko import karein
import "./assets/css/style.css";
import "./assets/css/style_extended.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/property/:id" element={<PropertyDetails />} />{" "}
          {/* Ye naya route add karein */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
