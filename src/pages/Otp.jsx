import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "../styles/Form.css";
import { loginVerifyOtp } from "../api/authApi";
import { saveSession } from "../api/session";


export default function Otp() {
const [otp, setOtp] = useState("");
const navigate = useNavigate();
const location = useLocation();
const email = location?.state?.email || "";


const verify = async (e) => {
e.preventDefault();
try {
const res = await loginVerifyOtp({ email, otp });
// Expect backend to return { success: true, user: {...} }
if (res?.success) {
saveSession({ email: res.user.email, id: res.user.id, aadharAuthenticated: res.user.aadharAuthenticated });
// If you add roles later, branch here.
navigate("/user-dashboard");
} else {
alert(res || "Invalid OTP");
}
} catch (err) {
alert(err?.response?.data || "Invalid or expired OTP");
}
};


return (
<div className="form-container">
<h2 className="form-title">Verify OTP</h2>
<form className="form-box" onSubmit={verify}>
<input
type="text"
placeholder={`Enter OTP sent to ${email || "your email"}`}
value={otp}
onChange={(e) => setOtp(e.target.value)}
/>
<button className="btn-submit" type="submit">Login</button>
<div className="form-links">
Wrong screen? <Link to="/login">Back to Login</Link>
</div>
</form>
</div>
);
}