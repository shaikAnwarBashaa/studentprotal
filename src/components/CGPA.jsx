// src/components/CGPA.jsx
import React from "react";

export default function CGPA() {
  const courses = [
    { name: "Math", credit: 3, points: 4 },
    { name: "Physics", credit: 4, points: 3.5 },
  ];

  // calculate weighted CGPA
  const totalCredits = courses.reduce((acc, c) => acc + c.credit, 0);
  const totalPoints = courses.reduce((acc, c) => acc + c.credit * c.points, 0);
  const cgpa = (totalPoints / totalCredits).toFixed(2);

  return (
    <div>
      <h2 className="text-primary mb-3">CGPA</h2>
      <hr />

      <div className="card shadow-sm p-4">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr>
              <th>Course Name</th>
              <th>Credit Units</th>
              <th>Grade Points</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.credit}</td>
                <td>{c.points}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="mt-3 fs-5">
          <strong>Your CGPA: </strong>
          <span className="text-primary fw-semibold">{cgpa}</span>
        </p>
      </div>
    </div>
  );
}
