// // src/components/Topbar.jsx
// import React from 'react'

// export default function Topbar(){
//   return (
//     <nav className="navbar navbar-expand navbar-primary bg-primary px-4" style={{height: '64px'}}>
//       <span className="navbar-brand text-white">Home</span>
//       <div className="ms-auto">
//         <i className="bi bi-person-circle text-white" style={{fontSize: '1.6rem'}}></i>
//       </div>
//     </nav>
//   )
// }
// src/components/Topbar.jsx
import React, { useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import EditPersonalModal from "./EditPersonalModal";
import ChangePasswordModal from "./ChangePasswordModal";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showChange, setShowChange] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear demo stored data and navigate to login
    localStorage.removeItem("studentPersonal");
    localStorage.removeItem("studentPassword");
    // Optionally clear all localStorage: localStorage.clear();
    navigate("/login");
  };

  const handleSavePersonal = (updated) => {
    // optional: you can fire an event or use context to notify other components
    // For now, localStorage change will be read by Dashboard when it loads
    console.log("saved personal", updated);
  };



  useEffect(() => {
    const handler = () => setShowEdit(true);
    window.addEventListener("openEditPersonal", handler);
    return () => window.removeEventListener("openEditPersonal", handler);
  }, []);


  

  return (
    <>
      <header className="topbar d-flex align-items-center justify-content-between px-4 py-2">
        <div className="brand-link">Home</div>

        <div className="position-relative">
          <button
            className="btn btn-sm btn-light rounded-circle"
            onClick={() => setMenuOpen((s) => !s)}
            aria-label="profile"
          >
            <FaUserCircle size={22} />
          </button>

          {menuOpen && (
            <div className="dropdown-menu show dropdown-menu-end mt-2 p-2" style={{ minWidth: 180, right: 0 }}>
              <button className="dropdown-item" onClick={() => { setShowEdit(true); setMenuOpen(false); }}>
                Edit Personal Data
              </button>
              <button className="dropdown-item" onClick={() => { setShowChange(true); setMenuOpen(false); }}>
                Change Password
              </button>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item text-danger" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      <EditPersonalModal show={showEdit} onClose={() => setShowEdit(false)} onSave={handleSavePersonal} />
      <ChangePasswordModal show={showChange} onClose={() => setShowChange(false)} />
    </>
  );
}
