import React from "react";
import "../styles/Dashboard.css";
 
/*
 Props:
  - role: "user" | "admin" | "staff"
  - selected: string
  - onSelect(menuKey)
  - onLogout()
*/
export default function Sidebar({ role = "user", selected, onSelect, onLogout }) {
  const userMenus = [
    { key: "profile", label: "My Profile" },
    { key: "timeslot", label: "Time Slot Selection" },
    { key: "products", label: "Products" },
    { key: "confirmation", label: "Confirmation" }
  ];
  const adminMenus = [
    { key: "addusers", label: "Add Users" },
    { key: "addemployees", label: "Add Employees" },
    { key: "listusers", label: "List Users" },
    { key: "refill", label: "Refill / TimeSlots" },
    { key: "addproducts", label: "Add Products" }
  ];
  const staffMenus = [
    { key: "carddetails", label: "User Card Details" },
    { key: "purchased", label: "Purchased Items" },
    { key: "update", label: "Update Purchased" }
  ];
 
  const menus = role === "admin" ? adminMenus : role === "staff" ? staffMenus : userMenus;
 
  return (
    <div className="side-wrap">
      <div className="side-brand">RationX</div>
      <div className="side-menus">
        {menus.map((m) => (
          <div
            key={m.key}
            className={`side-item ${selected === m.key ? "active" : ""}`}
            onClick={() => onSelect(m.key)}
          >
            {m.label}
          </div>
        ))}
      </div>
      <div style={{flex:1}} />
      <div className="side-logout" onClick={onLogout}>Logout</div>
    </div>
  );
}
 