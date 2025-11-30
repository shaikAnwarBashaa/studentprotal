// src/components/ChangePasswordModal.jsx
import React, { useState, useEffect } from "react";

export default function ChangePasswordModal({ show, onClose }) {
  const [form, setForm] = useState({ oldPassword: "", newPassword: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (show) {
      setForm({ oldPassword: "", newPassword: "", confirm: "" });
      setErrors({});
      setMessage("");
    }
  }, [show]);

  const validate = () => {
    const e = {};
    // NOTE: we store a demo "password" in localStorage for testing, default 'password123'
    const savedPassword = localStorage.getItem("studentPassword") || "password123";
    if (!form.oldPassword) e.oldPassword = "Enter your current password";
    else if (form.oldPassword !== savedPassword) e.oldPassword = "Current password incorrect";
    if (!form.newPassword || form.newPassword.length < 6) e.newPassword = "New password must be at least 6 characters";
    if (form.newPassword !== form.confirm) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
    setMessage("");
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // Save new password (demo only)
    localStorage.setItem("studentPassword", form.newPassword);
    setMessage("Password changed successfully.");
    setTimeout(() => {
      onClose();
    }, 800);
  };

  if (!show) return null;

  return (
    <div className="modal-backdrop-custom">
      <div className="modal-dialog-custom card p-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="m-0">Change Password</h5>
          <button className="btn btn-sm btn-light" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label className="form-label">Current Password</label>
            <input type="password" className={`form-control ${errors.oldPassword ? "is-invalid" : ""}`} name="oldPassword" value={form.oldPassword} onChange={handleChange} />
            {errors.oldPassword && <div className="invalid-feedback">{errors.oldPassword}</div>}
          </div>

          <div className="mb-2">
            <label className="form-label">New Password</label>
            <input type="password" className={`form-control ${errors.newPassword ? "is-invalid" : ""}`} name="newPassword" value={form.newPassword} onChange={handleChange} />
            {errors.newPassword && <div className="invalid-feedback">{errors.newPassword}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Confirm New Password</label>
            <input type="password" className={`form-control ${errors.confirm ? "is-invalid" : ""}`} name="confirm" value={form.confirm} onChange={handleChange} />
            {errors.confirm && <div className="invalid-feedback">{errors.confirm}</div>}
          </div>

          {message && <div className="alert alert-success">{message}</div>}

          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Change Password</button>
          </div>
        </form>
      </div>
    </div>
  );
}
