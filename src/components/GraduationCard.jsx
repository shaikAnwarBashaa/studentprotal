// src/components/GraduationCard.jsx
import React from 'react'

export default function GraduationCard(){
  const grad = {
    bachelors: 'B.Tech',
    discipline: 'CSE',
    joiningDate: '2022-08-01'
  }

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <h5 className="card-title">Graduation Details</h5>
        <hr />
        <p><strong>Bachelors:</strong> {grad.bachelors}</p>
        <p><strong>Discipline:</strong> {grad.discipline}</p>
        <p><strong>Joining Date:</strong> {grad.joiningDate}</p>
      </div>
    </div>
  )
}
