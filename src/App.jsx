// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import Courses from "./components/Courses";

import CGPA from "./components/CGPA";

import Assignments from "./components/Assignments";

import Login from "./components/Login";

// Temporary placeholder pages (you can create them later)


export default function App() {
  return (
    <Router>
      <div className="d-flex">
        {/* Sidebar (always visible) */}
        <Sidebar />

        {/* Main content area */}
        <div className="flex-grow-1">
          <Topbar />

          {/* Dynamic content area (changes with route) */}
          <main className="p-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/cgpa" element={<CGPA />} />
              <Route path="/assignments" element={<Assignments />} />
              <Route  path="/login"  element={<Login/>}/>


            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
