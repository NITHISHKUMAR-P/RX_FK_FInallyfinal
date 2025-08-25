import React, { useState } from "react";
import "../../styles/Form.css";

export default function PasswordStep({ form, setForm, onNext, onBack }) {
  const [confirmPassword, setConfirmPassword] = useState("");

  const proceed = async () => {
    if (!form.password || !confirmPassword) {
      return alert("Please enter and confirm your password.");
    }
    if (form.password !== confirmPassword) {
      return alert("Passwords do not match.");
    }

    try {
      const res = await fetch(`http://localhost:8081/api/users/register/${form.id}/set-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: form.password }),
      });

      const contentType = res.headers.get("content-type");
      let data = {};
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      }

      if (res.ok && data.success) {
        alert("✅ " + data.message);
        onNext(); // Redirect to AadharDisplay.jsx
      } else {
        alert("❌ " + (data.message || "Failed to set password"));
      }
    } catch (e) {
      alert("❌ Error: " + e.message);
    }
  };

  return (
    <div className="form-box">
      <div className="step-sub">Set Your Password</div>

      <input
        type="password"
        placeholder="Enter Password"
        value={form.password || ""}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />

      <div className="form-actions">
        <button className="btn-cancel" onClick={onBack}>
          Back
        </button>
        <button className="btn-submit" onClick={proceed}>
          Next
        </button>
      </div>
    </div>
  );
}
