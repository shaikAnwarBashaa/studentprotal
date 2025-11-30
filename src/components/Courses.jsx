// src/components/Courses.jsx
import React, { useState } from "react";

export default function Courses() {
  const [search, setSearch] = useState("");
  const [filteredCourses, setFilteredCourses] = useState([]);

  const courses = [
    { name: "Math", id: "MATH101", credit: 3, grade: "A", points: 4 },
    { name: "Physics", id: "PHY101", credit: 4, grade: "B+", points: 3.5 },
    { name: "Chemistry", id: "CHEM101", credit: 3, grade: "A-", points: 3.7 },
  ];

  const handleSearch = () => {
    const term = search.toLowerCase();
    const filtered = courses.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.id.toLowerCase().includes(term)
    );
    setFilteredCourses(filtered);
  };

  const handleClear = () => {
    setSearch("");
    setFilteredCourses([]);
  };

  const dataToDisplay = filteredCourses.length ? filteredCourses : courses;

  return (
    <div>
      <h2 className="text-primary mb-3">Courses</h2>
      <hr />

      <div className="card shadow-sm p-4">
        {/* Search bar */}
        <div className="d-flex align-items-center mb-3">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Search by Course Name or Course ID"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-primary me-2" onClick={handleSearch}>
            Search
          </button>
          <button className="btn btn-secondary" onClick={handleClear}>
            Clear All
          </button>
        </div>

        {/* Table */}
        <table className="table table-bordered align-middle text-center">
          <thead className="table-light">
            <tr>
              <th>Course Name</th>
              <th>Course ID</th>
              <th>Credit Units</th>
              <th>Grade</th>
              <th>Grade Points</th>
            </tr>
          </thead>
          <tbody>
            {dataToDisplay.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.id}</td>
                <td>{c.credit}</td>
                <td>
                  <span
                    className="badge bg-success bg-opacity-25 text-success px-3 py-2"
                    style={{ fontWeight: "500" }}
                  >
                    {c.grade}
                  </span>
                </td>
                <td>{c.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
