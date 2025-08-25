import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/App.css";
 
export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <header className="nav">
      <div className="brand">
        Ration<span>X</span>
      </div>
     
    </header>
  );
}
 