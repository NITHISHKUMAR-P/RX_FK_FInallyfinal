import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Form.css";

import { loginSendOtp } from "../api/authApi";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // new state for password
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    const response = await loginSendOtp(email, password);
    alert(response); // shows "Login OTP sent to email ..."

    navigate("/otp", { state: { email, mode: "login" } });
  } catch (err) {
    if (err === "User not found") {
      if (window.confirm("User not registered. Register now?")) {
        navigate("/register");
      }
    } else {
      alert(err);
    }
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="form-container">
      <h2 className="form-title">Login to RationX</h2>

      <form onSubmit={handleSubmit} className="form-box">
        {/* Email Field */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password Field */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Submit Button */}
        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Sending OTP..." : "Login"}
        </button>
      </form>

      {/* Switch Link at the bottom */}
      <p className="switch-link">
        Don’t have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
}
