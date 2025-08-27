import React from "react";
import { useLocation } from "react-router-dom";
import "../styles/App.css";

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <header className="nav">
      <div className="nav-center">
        <div className="brand">
          Ration<span>X</span>
        </div>
      </div>
    </header>
  );
}
