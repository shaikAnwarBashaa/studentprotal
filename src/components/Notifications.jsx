// src/components/Notifications.jsx
import React from 'react'

export default function Notifications(){
  const notes = [
    {id:1, text: 'Fee payment due before 20th Aug', status: 'Pending'},
    {id:2, text: 'Upload all certificates', status: 'Pending'}
  ]

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Admin Notifications</h5>
        <hr />
        {notes.map(n => (
          <div key={n.id} className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded">
            <div>{n.text}</div>
            <div><span className="badge bg-danger text-light">{n.status}</span></div>
          </div>
        ))}
      </div>
    </div>
  )
}
