import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar.jsx";
import { demoProducts, demoTimeSlots } from "../../data/demoData";
import "../../styles/Dashboard.css";
import "../../styles/TimeSlot.css";

// TimeSlotSelector Component
function TimeSlotSelector({ onBook }) {
  const years = [2025, 2026, 2027];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);
  const times = [
    "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
    "06:00 PM", "07:00 PM"
  ];

  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!year || !month || !date || !start || !end) {
      alert("Fill all fields");
      return;
    }
    onBook({ id: Date.now(), year, month, date, start, end });
  };

  return (
    <div className="timeslot-card">
      <h3>Choose Time Slot</h3>
      <form className="timeslot-form" onSubmit={submit}>
        <label>Year</label>
        <select value={year} onChange={(e) => setYear(e.target.value)} required>
          <option value="">Select</option>
          {years.map(y => <option key={y} value={y}>{y}</option>)}
        </select>

        <label>Month</label>
        <select value={month} onChange={(e) => setMonth(e.target.value)} required>
          <option value="">Select</option>
          {months.map(m => <option key={m} value={m}>{m}</option>)}
        </select>

        <label>Date</label>
        <select value={date} onChange={(e) => setDate(e.target.value)} required>
          <option value="">Select</option>
          {dates.map(d => <option key={d} value={d}>{d}</option>)}
        </select>

        <label>Start Time</label>
        <select value={start} onChange={(e) => setStart(e.target.value)} required>
          <option value="">Select</option>
          {times.map(t => <option key={t} value={t}>{t}</option>)}
        </select>

        <label>End Time</label>
        <select value={end} onChange={(e) => setEnd(e.target.value)} required>
          <option value="">Select</option>
          {times.map(t => <option key={t} value={t}>{t}</option>)}
        </select>

        <button className="btn-primary" type="submit">Book Slot</button>
      </form>
    </div>
  );
}

// Main UserDashboard Component
export default function UserDashboard() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("profile");
  const [products] = useState(demoProducts);
  const [timeslots] = useState(demoTimeSlots);
  const [booked, setBooked] = useState([]);

  const logout = () => navigate("/login");

  const bookSlot = (slot) => {
    setBooked(prev => [...prev, slot]);
    alert("Slot booked (mock)");
    setSelected("confirmation");
  };

  const purchaseProduct = (p) => {
    alert(`Requested purchase of ${p.name} (mock).`);
  };
  return (
    <div className="dashboard-root">
      <Sidebar role="user" selected={selected} onSelect={setSelected} onLogout={logout} />
      <div className="dashboard-main">
        <h1>User Dashboard</h1>

        {selected === "profile" && (
          <div className="panel">
            <h3>My Profile</h3>
            <div className="profile-box">
              <p><strong>Name:</strong> Demo User</p>
              <p><strong>Card No:</strong> RC1234</p>
              <p><strong>Mobile:</strong> 9876543210</p>
            </div>
          </div>
        )}

        {selected === "timeslot" && (
          <div className="panel">
            <TimeSlotSelector onBook={bookSlot} />
            <h4 style={{ marginTop: 16 }}>Existing Slots</h4>
            <ul>
              {timeslots.map(ts => (
                <li key={ts.id}>
                  {ts.year} {ts.month} {ts.date} ({ts.start} - {ts.end})
                </li>
              ))}
            </ul>
          </div>
        )}

        {selected === "products" && (
          <div className="panel">
            <h3>Products</h3>
            <table className="simple-table">
              <thead>
                <tr><th>Product</th><th>Total Kg</th><th>Available</th><th>Action</th></tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.totalKg}</td>
                    <td>{p.availableKg}</td>
                    <td>
                      <button className="btn-primary" onClick={() => purchaseProduct(p)}>Purchase</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selected === "confirmation" && (
          <div className="panel">
            <h3>Booked Slots</h3>
            {booked.length === 0 ? (
              <p>No bookings yet.</p>
            ) : (
              <table className="simple-table">
                <thead>
                  <tr><th>Date</th><th>Time</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {booked.map(b => (
                    <tr key={b.id}>
                      <td>{b.year}-{b.month}-{b.date}</td>
                      <td>{b.start} - {b.end}</td>
                      <td>Confirmed</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
