import React, { useState } from "react";
import "../../styles/Form.css";

export default function RationCardStep({ form, setForm, onNext, onBack }) {
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Send OTP via backend
  const sendOtp = async () => {
    if (!form.email || !form.rationNumber || !form.name) {
      return alert("⚠️ Please enter all fields before sending OTP");
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8081/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let data = {};
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      }

      if (res.ok && data.success) {
        setEmailOtpSent(true);
        alert("✅ " + data.message);
      } else {
        alert("❌ " + (data.message || "Failed to send OTP"));
      }
    } catch (e) {
      alert("❌ Error sending OTP: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Verify OTP via backend
  const verifyOtp = async () => {
    if (!form.emailOtp) return alert("⚠️ Please enter the OTP");

    setLoading(true);
    try {
      const res = await fetch(
        "http://localhost:8081/api/users/register/verify-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            otp: form.emailOtp,
          }),
        }
      );

      let data = {};
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      }

      if (res.ok && data.success) {
        alert("✅ " + data.message);

        // ✅ save userId from backend into form
        setForm({ ...form, id: data.userId });

        // ✅ move automatically to next step (MobilePasswordStep)
        onNext();
      } else {
        alert("❌ " + (data.message || "Invalid OTP"));
      }
    } catch (e) {
      alert("❌ Error verifying OTP: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-box">
      <div className="step-sub">Ration Card & Email Verification</div>

      <input
        type="text"
        placeholder="Ration Card Number"
        value={form.rationNumber}
        onChange={(e) => setForm({ ...form, rationNumber: e.target.value })}
      />
      <input
        type="text"
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <div className="otp-row">
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <button
          type="button"
          className="btn-small"
          onClick={sendOtp}
          disabled={loading}
        >
          {loading ? "Sending..." : "Send OTP"}
        </button>
      </div>

      {emailOtpSent && (
        <div className="otp-row">
          <input
            type="text"
            placeholder="Enter Email OTP"
            value={form.emailOtp || ""}
            onChange={(e) => setForm({ ...form, emailOtp: e.target.value })}
          />
          <button
            type="button"
            className="btn-small secondary"
            onClick={verifyOtp}
            disabled={loading}
          >
            {loading ? "Verifying..." : "Verify"}
          </button>
        </div>
      )}

      <div className="form-actions">
        <button type="button" className="btn-cancel" onClick={onBack}>
          Back
        </button>
      </div>
    </div>
  );
}
