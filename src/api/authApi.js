import http from "./http";
import axios from "axios";

/**
* Step 1 (B): verify email OTP
*/
export const registerStep1VerifyOtp = async ({ email, otp }) => {
const { data } = await http.post("/users/register/step1", { email, otp });
return data; // "Email verified successfully"
};


/**
* Step 3: set password for userId
*/
export const setPassword = async (userId, { password, confirmPassword }) => {
const { data } = await http.post(`/users/register/${userId}/set-password`, {
password,
confirmPassword,
});
return data;
};


/**
* Step 4 (A): initiate Aadhaar KYC (sends SMS OTP to mapped phone)
*/
export const initiateKyc = async ({ rationNumber, aadhaarNumber }) => {
const { data } = await http.post("/users/register/kyc/initiate", null, {
params: { rationNumber, aadhaarNumber },
});
return data; // "OTP sent to registered mobile"
};


/**
* Step 4 (B): complete Aadhaar KYC (verify SMS OTP server-side)
*/
export const completeKyc = async ({ email, aadhaarNumber, otp }) => {
const { data } = await http.post("/users/register/kyc/complete", null, {
params: { email, aadhaarNumber, otp },
});
return data; // "KYC completed successfully"
};


/**
* Step 5 (A): login => sends email OTP every time
*/
// authApi.js


export const loginSendOtp = async (email, password) => {
  const res = await axios.post("http://localhost:8081/api/users/login", {
    email,
    password,
  });
  return res.data.message; // returns "Login OTP sent to email ..."
};


/**
* Step 5 (B): verify login OTP (ADD this endpoint in controller if missing)
* Re-uses email OTP verification. Keep it separate for clarity.
*/
export const loginVerifyOtp = async ({ email, otp }) => {
// Backends options:
// 1) Add a dedicated endpoint /users/login/verify that calls userService.verifyOtp(email, otp)
// 2) Or reuse /users/register/step1 with {email, otp}. Here we call a dedicated one.
const { data } = await http.post("/users/login/verify", { email, otp });
return data; // e.g., { success: true, user: {...} }
};