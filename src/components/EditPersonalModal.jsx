// src/components/EditPersonalModal.jsx
import React, { useState, useEffect } from "react";

export default function EditPersonalModal({ show, onClose, onSave }) {
  // initial empty structure
  const initial = {
    id: "",
    name: "",
    phone: "",
    email: "",
    altEmail: ""
  };

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  // load saved data from localStorage when modal opens
  useEffect(() => {
    if (show) {
      const saved = JSON.parse(localStorage.getItem("studentPersonal")) || null;
      setForm(saved || {
        id: "21f41a05a0",
        name: "John Doe",
        phone: "+91 9876543210",
        email: "johndoe@example.com",
        altEmail: "johndoe.alt@example.com"
      });
      setErrors({});
    }
  }, [show]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    // altEmail is optional
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    // Save to localStorage and call parent
    localStorage.setItem("studentPersonal", JSON.stringify(form));
    onSave && onSave(form);
    onClose();
  };

  if (!show) return null;

  return (
    <div className="modal-backdrop-custom">
      <div className="modal-dialog-custom card p-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="m-0">Edit Personal Data</h5>
          <button className="btn btn-sm btn-light" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label className="form-label">ID</label>
            <input className="form-control" name="id" value={form.id} onChange={handleChange} />
          </div>

          <div className="mb-2">
            <label className="form-label">Name</label>
            <input className={`form-control ${errors.name ? "is-invalid" : ""}`} name="name" value={form.name} onChange={handleChange} />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-2">
            <label className="form-label">Phone</label>
            <input className={`form-control ${errors.phone ? "is-invalid" : ""}`} name="phone" value={form.phone} onChange={handleChange} />
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>

          <div className="mb-2">
            <label className="form-label">Email</label>
            <input className={`form-control ${errors.email ? "is-invalid" : ""}`} name="email" value={form.email} onChange={handleChange} />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Alternative Email</label>
            <input className="form-control" name="altEmail" value={form.altEmail} onChange={handleChange} />
          </div>

          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}
