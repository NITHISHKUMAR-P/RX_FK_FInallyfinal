// import React, { useState } from "react";
// import "../../styles/Form.css";
 
// export default function RoleSelection({ form, setForm, onNext, onBack }) {
//   const [role, setRole] = useState(form.role || "");
 
//   const pick = (value) => setRole(value);
 
//   const proceed = () => {
//     if (!role) return alert("Please select a role.");
//     setForm({ ...form, role });
//     onNext();
//   };
 
//   return (
//     <div className="form-box">
//       <div className="step-sub">Choose your role</div>
//       <div className="role-circles">
//         <div className={`role-circle user ${role === "user" ? "role-selected" : ""}`} onClick={() => pick("user")}>User</div>
//         <div className={`role-circle staff ${role === "staff" ? "role-selected" : ""}`} onClick={() => pick("staff")}>Staff</div>
//         <div className={`role-circle admin ${role === "admin" ? "role-selected" : ""}`} onClick={() => pick("admin")}>Admin</div>
//       </div>
//       <div className="form-actions">
//         <button className="btn-cancel" onClick={onBack}>Back</button>
//         <button className="btn-submit" onClick={proceed}>Next</button>
//       </div>
//     </div>
//   );
// }


 
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import '../../styles/role.css'
 
// export default function RoleSelection({ setForm }) {
//   const navigate = useNavigate();
 
//   const pick = (value) => {
//     if (typeof setForm === "function") {
//       setForm((prevForm) => ({ ...prevForm, role: value }));
//     }
 
//     if (value === "user") {
//       navigate("/login");
//     } else {
//       alert(`Selected role: ${value}`);
//     }
//   };
 
//   return (
//     <div className="form-box">
//       <div className="step-sub">Choose your role</div>
//       <div className="role-circles">
//         <div className="role-circle user" onClick={() => pick("user")}>
//           User
//         </div>
//         <div className="role-circle staff" onClick={() => pick("staff")}>
//           Staff
//         </div>
//         <div className="role-circle admin" onClick={() => pick("admin")}>
//           Admin
//         </div>
//       </div>
//     </div>
//   );
// }
 
import React from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/role.css";
import { FaUser, FaUserTie, FaUserShield } from "react-icons/fa";

export default function RoleSelection() {
  const navigate = useNavigate();

  const pick = (value) => {
    navigate("/login", { state: { role: value } });
  };

  return (
    <div className="form-box">
      <div className="step-sub">Choose Your Role</div>
      <div className="role-circles">
        <div className="role-circle user" onClick={() => pick("user")}>
          <FaUser className="role-icon" />
          <div className="role-label">User</div>
        </div>
        <div className="role-circle staff" onClick={() => pick("staff")}>
          <FaUserTie className="role-icon" />
          <div className="role-label">Staff</div>
        </div>
        <div className="role-circle admin" onClick={() => pick("admin")}>
          <FaUserShield className="role-icon" />
          <div className="role-label">Admin</div>
        </div>
      </div>
    </div>
  );
}
