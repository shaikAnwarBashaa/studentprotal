import React, { useState } from "react";
// import "./Modal.css"; // Optional if you have modal custom styles

export default function EditPersonalData({ show, onClose }) {
  const [formData, setFormData] = useState({
    id: "21f41a05a0",
    name: "John Doe",
    phone: "+91 9876543210",
    email: "johndoe@example.com",
    altEmail: "johndoe.alt@example.com"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h4 className="mb-3">Edit Personal Data</h4>

        <div className="mb-3">
          <label className="form-label">ID (readonly)</label>
          <input className="form-control" value={formData.id} readOnly />
        </div>

        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            name="name"
            className="form-control"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            name="phone"
            className="form-control"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            name="email"
            className="form-control"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Alternative Email</label>
          <input
            name="altEmail"
            className="form-control"
            value={formData.altEmail}
            onChange={handleChange}
          />
        </div>

        {/* ✅ Buttons */}
        <div className="d-flex justify-content-end gap-2 mt-3">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              alert("✅ Personal Data Saved!");
              onClose();
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
