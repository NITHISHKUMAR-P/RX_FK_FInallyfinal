import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoProducts, demoTimeSlots } from "../../data/demoData";
import "../../styles/TimeSlot.css";
import "../../styles/Dashboard.css";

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

export default function UserDashboard() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("profile");
  const [products] = useState(demoProducts);
  const [timeslots] = useState(demoTimeSlots);
  const [booked, setBooked] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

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
      <header className="dashboard-header">
        {/* Optional header content */}
      </header>

      <div className="dashboard-body">
        <button className="toggle-button outside" onClick={() => setSidebarOpen(!sidebarOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
          {sidebarOpen && (
            <>
              <button onClick={() => setSelected("profile")}>My Profile</button>
              <button onClick={() => setSelected("timeslot")}>Time Slot</button>
              <button onClick={() => setSelected("products")}>Products</button>
              <button onClick={() => setSelected("confirmation")}>Confirmation</button>
              <button onClick={logout}>Logout</button>
            </>
          )}
        </aside>

        <main className="dashboard-main">
          {selected === "profile" && (
            <div className="panel">
              <h3>Welcome, Harsha!</h3>
              <div className="profile-box">
                <p>This is your profile dashboard. Use the sidebar to navigate.</p>
              </div>
            </div>
          )}

          {selected === "timeslot" && <TimeSlotSelector onBook={bookSlot} />}

          {selected === "products" && (
            <div className="panel">
              <h3>Available Products</h3>
              <table className="simple-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.quantity}</td>
                      <td>
                        <button className="btn-primary" onClick={() => purchaseProduct(p)}>
                          Request
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {selected === "confirmation" && (
            <div className="panel">
              <h3>Booked Time Slots</h3>
              {booked.length === 0 ? (
                <p>No slots booked yet.</p>
              ) : (
                <table className="simple-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Start</th>
                      <th>End</th>
                    </tr>
                  </thead>
                  <tbody>
                    {booked.map(slot => (
                      <tr key={slot.id}>
                        <td>{`${slot.date} ${slot.month} ${slot.year}`}</td>
                        <td>{slot.start}</td>
                        <td>{slot.end}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </main>
      </div>

      <footer className="govt-footer">
        <p>© 2025 Government of Tamil Nadu - Department of Civil Supplies</p>
        <p>Helpline: 1967 | Email: support@tnpds.gov.in</p>
      </footer>
    </div>
  );
}
