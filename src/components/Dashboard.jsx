
// src/components/Dashboard.jsx
import React, { useState } from 'react'
import PersonalCard from './PersonalCard'
import GraduationCard from './GraduationCard'
import Notifications from './Notifications'
import EditPersonalData from './EditPersonalData'  // ✅ IMPORT MODAL

export default function Dashboard() {

  const [showEditModal, setShowEditModal] = useState(false); // ✅ State for modal

  return (
    <div>
      <h2 className="text-primary mb-3">Dashboard</h2>

      <div className="row">
        <div className="col-lg-6 mb-3">
          {/* ✅ Button to open modal */}
          <PersonalCard onEditClick={() => setShowEditModal(true)} />
        </div>
        <div className="col-lg-6 mb-3">
          <GraduationCard />
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <Notifications />
        </div>
      </div>

      {/* ✅ Modal Component */}
      <EditPersonalData 
        show={showEditModal} 
        onClose={() => setShowEditModal(false)} 
      />

    </div>
  )
}
