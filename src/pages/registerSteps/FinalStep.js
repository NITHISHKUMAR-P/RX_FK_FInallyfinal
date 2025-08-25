import React, { useState } from "react";
import axios from "axios";

const FinalStep = ({ formData, prevStep }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setMessage("");

    try {
      // Send final data to Spring Boot backend
      const response = await axios.post("http://localhost:8081/users/register", formData);

      if (response.data.success) {
        setMessage("✅ Registration successful! Please check your email/phone for OTP.");
      } else {
        setMessage("❌ Registration failed. Try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setMessage("⚠️ Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-bold mb-4">Step 9: Review & Submit</h2>

      <div className="space-y-2">
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>
        <p><strong>Address:</strong> {formData.address}</p>
        <p><strong>Ration Card Type:</strong> {formData.rationCardType}</p>
        {/* 🔑 Add more fields if your previous steps collected extra data */}
      </div>

      {message && (
        <p className={`mt-4 ${message.startsWith("✅") ? "text-green-600" : "text-red-600"}`}>
          {message}
        </p>
      )}

      <div className="flex justify-between mt-6">
        <button
          onClick={prevStep}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>
    </div>
  );
};

export default FinalStep;
