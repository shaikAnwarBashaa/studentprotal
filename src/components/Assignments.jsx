// src/components/Assignments.jsx
import React, { useState } from "react";

export default function Assignments() {
  const [courseFilter, setCourseFilter] = useState("");
  const [assignmentFilter, setAssignmentFilter] = useState("");

  const allAssignments = [
    { id: "A1", courseId: "MATH101", status: "Completed" },
    { id: "A2", courseId: "PHY101", status: "Ongoing" },
  ];

  const filteredAssignments = allAssignments.filter(
    (a) =>
      a.courseId.toLowerCase().includes(courseFilter.toLowerCase()) &&
      a.id.toLowerCase().includes(assignmentFilter.toLowerCase())
  );

  const clearFilters = () => {
    setCourseFilter("");
    setAssignmentFilter("");
  };

  return (
    <div>
      <h2 className="text-primary mb-3">Assignments</h2>
      <hr />

      <div className="card shadow-sm p-4">
        <div className="d-flex align-items-center mb-3 gap-2 flex-wrap">
          <input
            type="text"
            className="form-control"
            placeholder="Filter by Course ID"
            style={{ maxWidth: "250px" }}
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
          />
          <input
            type="text"
            className="form-control"
            placeholder="Filter by Assignment ID"
            style={{ maxWidth: "250px" }}
            value={assignmentFilter}
            onChange={(e) => setAssignmentFilter(e.target.value)}
          />
          <button
            className="btn btn-primary"
            onClick={() => {}}
          >
            Search
          </button>
          <button className="btn btn-secondary" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>

        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr>
              <th>Assignment ID</th>
              <th>Course ID</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredAssignments.map((a, i) => (
              <tr key={i}>
                <td>{a.id}</td>
                <td>{a.courseId}</td>
                <td>
                  {a.status === "Completed" ? (
                    <span className="badge bg-success">Completed</span>
                  ) : (
                    <span className="badge bg-danger">Ongoing</span>
                  )}
                </td>
              </tr>
            ))}
            {filteredAssignments.length === 0 && (
              <tr>
                <td colSpan="3" className="text-muted">
                  No assignments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
