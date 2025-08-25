import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar.jsx";
import { demoUsers, demoProducts } from "../../data/demoData";
import "../../styles/Dashboard.css";

export default function StaffDashboard() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("carddetails");
  const [users] = useState(demoUsers.filter(u => u.role === "user"));
  const [products, setProducts] = useState(demoProducts);

  const logout = () => navigate("/login");

  const markPurchased = (id) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, availableKg: Math.max(0, p.availableKg - 5) } : p
      )
    );
    alert("Marked purchased/updated stock (mock).");
  };

  return (
    <div className="dashboard-root">
      <Sidebar role="staff" selected={selected} onSelect={setSelected} onLogout={logout} />
      <div className="dashboard-main">
        <h1>Staff Dashboard</h1>

        {selected === "carddetails" && (
          <div className="panel">
            <h3>User Card Details</h3>
            <table className="simple-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Card No</th>
                  <th>Aadhar</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.rationNo}</td>
                    <td>{u.aadhaar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selected === "purchased" && (
          <div className="panel">
            <h3>Products Status</h3>
            <table className="simple-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Available Kg</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.availableKg}</td>
                    <td>
                      <button className="btn-primary" onClick={() => markPurchased(p.id)}>
                        Update Purchased
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selected === "update" && (
          <div className="panel">
            <h3>Update Purchased Items</h3>
            <p>Use "Purchased Items" to adjust stocks. This is mock frontend only.</p>
          </div>
        )}
      </div>
    </div>
  );
}
