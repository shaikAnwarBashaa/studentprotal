// src/components/Sidebar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: "bi-speedometer2", path: "/" },
    { name: "Courses", icon: "bi-book", path: "/courses" },
    { name: "CGPA", icon: "bi-calculator", path: "/cgpa" },
    { name: "Assignments", icon: "bi-journal-text", path: "/assignments" },
  ];

  return (
    <aside className="sidebar d-flex flex-column p-3 text-white">
      <div className="mb-4">
        <h5>🎓 Student Portal</h5>
      </div>

      <ul className="nav nav-pills flex-column mb-auto">
        {menuItems.map((item) => (
          <li key={item.name} className="nav-item">
            <Link
              to={item.path}
              className={`nav-link text-white ${
                location.pathname === item.path ? "active bg-primary" : ""
              }`}
            >
              <i className={`bi ${item.icon} me-2`}></i>
              {item.name}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <a className="text-white" href="#">
          <i className="bi bi-door-open me-2"></i>Logout
        </a>
      </div>
    </aside>
  );
}
