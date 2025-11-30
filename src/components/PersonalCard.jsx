




// import React, { useEffect, useState } from "react";

// export default function PersonalCard() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     const saved = JSON.parse(localStorage.getItem("studentPersonal"));
//     if (saved) setData(saved);
//     else {
//       const demo = {
//         id: "21f41a05a0",
//         name: "John Doe",
//         phone: "+91 9876543210",
//         email: "johndoe@example.com",
//         altEmail: "johndoe.alt@example.com"
//       };
//       setData(demo);
//     }

//     // subscribe to storage events in case another tab updated it
//     const onStorage = () => {
//       const latest = JSON.parse(localStorage.getItem("studentPersonal"));
//       if (latest) setData(latest);
//     };
//     window.addEventListener("storage", onStorage);
//     return () => window.removeEventListener("storage", onStorage);
//   }, []);

//   if (!data) return null;

//   return (
//     <div className="card portal-card">
//       <div className="card-body">
//         <h5 className="card-title">Personal Data</h5>
//         <hr />
//         <p><strong>ID:</strong> {data.id}</p>
//         <p><strong>Name:</strong> {data.name}</p>
//         <p><strong>Phone:</strong> {data.phone}</p>
//         <p><strong>Email:</strong> {data.email}</p>
//         <p><strong>Alternative Email:</strong> {data.altEmail}</p>
//         <button
//           className="btn btn-primary"
//           onClick={() => {
//             // open modal by toggling a topbar modal — easiest is clicking the topbar edit.
//             // But we provide a programmatic method: dispatch a custom event
//             window.dispatchEvent(new CustomEvent("openEditPersonal"));
//           }}
//         >
//           Edit Personal Data
//         </button>
//       </div>
//     </div>
//   );
// }




// src/components/PersonalCard.jsx
import React, { useEffect, useState } from "react";

export default function PersonalCard({ onEditClick }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("studentPersonal"));
    if (saved) setData(saved);
    else {
      const demo = {
        id: "21f41a05a0",
        name: "John Doe",
        phone: "+91 9876543210",
        email: "johndoe@example.com",
        altEmail: "johndoe.alt@example.com"
      };
      setData(demo);
    }

    const onStorage = () => {
      const latest = JSON.parse(localStorage.getItem("studentPersonal"));
      if (latest) setData(latest);
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (!data) return null;

  return (
    <div className="card portal-card">
      <div className="card-body">
        <h5 className="card-title">Personal Data</h5>
        <hr />
        <p><strong>ID:</strong> {data.id}</p>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Phone:</strong> {data.phone}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Alternative Email:</strong> {data.altEmail}</p>

        <button
          className="btn btn-primary btn-sm mt-2"
          onClick={onEditClick} // ✅ Opens modal from Dashboard state
        >
          Edit Personal Data
        </button>
      </div>
    </div>
  );
}

