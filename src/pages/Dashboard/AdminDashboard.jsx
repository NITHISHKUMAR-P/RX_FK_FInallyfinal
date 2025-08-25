import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar.jsx";
import { demoUsers, demoProducts, demoTimeSlots } from "../../data/demoData";
import "../../styles/Dashboard.css";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("addusers");
  const [users, setUsers] = useState(demoUsers);
  const [products, setProducts] = useState(demoProducts);
  const [timeslots] = useState(demoTimeSlots);

  const logout = () => navigate("/login");

  const addUser = (e) => {
    e.preventDefault();
    const form = e.target;
    const newUser = {
      id: Date.now(),
      role: form.role.value,
      name: form.name.value,
      mobile: form.mobile.value,
      password: form.password.value,
      cardNo: form.card?.value || ""
    };
    setUsers(prev => [...prev, newUser]);
    form.reset();
    alert("User added (mock).");
  };

  const addProduct = (e) => {
    e.preventDefault();
    const form = e.target;
    const p = {
      id: Date.now(),
      name: form.name.value,
      totalKg: Number(form.total.value),
      availableKg: Number(form.available.value)
    };
    setProducts(prev => [...prev, p]);
    form.reset();
    alert("Product added (mock).");
  };

  return (
    <div className="dashboard-root">
      <Sidebar role="admin" selected={selected} onSelect={setSelected} onLogout={logout} />
      <div className="dashboard-main">
        <h1>Admin Dashboard</h1>

        {selected === "addusers" && (
          <div className="panel">
            <h3>Add User</h3>
            <form className="panel-form" onSubmit={addUser}>
              <label>Name</label><input name="name" required />
              <label>Role</label>
              <select name="role">
                <option value="user">User</option>
                <option value="staff">Staff</option>
              </select>
              <label>Mobile</label><input name="mobile" required />
              <label>Password</label><input name="password" required />
              <label>Card No</label><input name="card" />
              <button className="btn-primary" type="submit">Add User</button>
            </form>
          </div>
        )}

        {selected === "addemployees" && (
          <div className="panel">
            <h3>Add Employee</h3>
            <form className="panel-form" onSubmit={addUser}>
              <input name="name" placeholder="Name" required />
              <select name="role">
                <option value="staff">Staff</option>
              </select>
              <input name="mobile" placeholder="Mobile" required />
              <input name="password" placeholder="Password" required />
              <button className="btn-primary" type="submit">Add Employee</button>
            </form>
          </div>
        )}

        {selected === "listusers" && (
          <div className="panel">
            <h3>List Users</h3>
            <table className="simple-table">
              <thead>
                <tr><th>Name</th><th>Role</th><th>Mobile</th></tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.role}</td>
                    <td>{u.mobile}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selected === "refill" && (
          <div className="panel">
            <h3>Refill Products / Time Slots</h3>
            <div>
              <h4>Time Slots</h4>
              <ul>
                {timeslots.map(t => (
                  <li key={t.id}>
                    {t.year}-{t.month}-{t.date} {t.start}-{t.end} ({t.status})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {selected === "addproducts" && (
          <div className="panel">
            <h3>Add Product</h3>
            <form onSubmit={addProduct} className="panel-form">
              <label>Name</label><input name="name" required />
              <label>Total Kg</label><input name="total" type="number" required />
              <label>Available Kg</label><input name="available" type="number" required />
              <button className="btn-primary" type="submit">Add Product</button>
            </form>

            <h4 style={{ marginTop: 20 }}>Existing Products</h4>
            <table className="simple-table">
              <thead>
                <tr><th>Name</th><th>Total</th><th>Available</th></tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.totalKg}</td>
                    <td>{p.availableKg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
