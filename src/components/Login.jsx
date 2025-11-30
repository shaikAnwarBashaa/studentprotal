// src/pages/Login.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const handleLogin = () => {
    // demo login: set default password & personal to localStorage
    localStorage.setItem("studentPassword", "password123");
    localStorage.setItem("studentPersonal", JSON.stringify({
      id: "21f41a05a0",
      name: "John Doe",
      phone: "+91 9876543210",
      email: "johndoe@example.com",
      altEmail: "johndoe.alt@example.com"
    }));
    navigate("/");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{height: "70vh"}}>
      <div className="card p-4" style={{minWidth: 320}}>
        <h5>Demo Login</h5>
        <p className="text-muted">Click Login to return to the portal (demo)</p>
        <button className="btn btn-primary w-100" onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}
