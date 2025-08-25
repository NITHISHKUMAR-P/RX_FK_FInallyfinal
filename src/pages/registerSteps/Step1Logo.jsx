import React from "react";
import { Link } from "react-router-dom";
import "../../styles/Form.css";
 
export default function Step1Logo({ onNext }) {
  return (
    <div className="form-box" style={{ textAlign: "center" }}>
      <div className="brand">Ration<span>X</span></div>
      <p className="brand-subtitle">smart public distribution</p>
 
      <button className="btn-submit" style={{ marginTop: 16 }} onClick={onNext}>
        Start Registration
      </button>
 
      <div className="form-links" style={{ marginTop: 12 }}>
        Already registered? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
 