import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { saveSession } from "../../data/demoData.js";
import "../../styles/Form.css";
 
export default function AadhaarStep({ form, setForm, onBack }) {
  const [otpSent, setOtpSent] = useState(false);
  const [generated, setGenerated] = useState("");
  const navigate = useNavigate();
 
  const sendOtp = async () => {
  // Safe check: if form.aadhaarNumber is undefined, treat it as empty string
  if (!(form.aadhaarNumber?.length === 12)) {
    return alert("Enter valid Aadhaar number (12 digits).");
  }

  try {
    const res = await fetch(
      "http://localhost:8081/api/users/register/kyc/initiate",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rationNumber: form.rationNumber,
          aadhaarNumber: form.aadhaarNumber,
        }),
      }
    );
    const data = await res.json();
    if (res.ok) {
      setOtpSent(true);
      alert(data.message); // "OTP sent to number ending with ...123"
    } else {
      alert(data.message || "Failed to send OTP");
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
};


  const finish = async () => {
    try {
      const res = await fetch(
        `http://localhost:8081/api/users/register/kyc/complete?email=${form.email}&aadhaarNumber=${form.aadhaarNumber}&otp=${form.aadhaarOtp}`,
        { method: "POST" }
      );
      const data = await res.json();
      if (res.ok && data.success) {
        alert("✅ Aadhaar verified successfully!");
        navigate("/login"); // redirect
      } else {
        alert("❌ " + data.message);
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div className="form-box">
      <div className="step-sub">Aadhaar Verification</div>

      <div className="otp-row">
        <input
          type="text"
          placeholder="Aadhaar Number"
          value={form.aadhaarNumber}
          onChange={(e) => setForm({ ...form, aadhaarNumber: e.target.value })}

        />
        <button className="btn-small" type="button" onClick={sendOtp}>
          Send OTP
        </button>
      </div>

      {otpSent && (
        <div className="otp-row">
          <input
            type="text"
            placeholder="Enter Aadhaar OTP"
            value={form.aadhaarOtp}
            onChange={(e) => setForm({ ...form, aadhaarOtp: e.target.value })}
          />
          <button
            className="btn-small secondary"
            type="button"
            onClick={finish}
          >
            Verify & Finish
          </button>
        </div>
      )}

      <div className="form-actions">
        <button className="btn-cancel" onClick={onBack}>
          Back
        </button>
      </div>

      
    </div>
  );
}
