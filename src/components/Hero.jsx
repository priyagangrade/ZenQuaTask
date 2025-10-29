import React from "react";
import { Button } from "react-bootstrap";

export default function HeroSection() {
  return (
    <div style={{ background: "#f8fafc", padding: "40px 0" }}>
      <div style={{ width: "90%", maxWidth: "1100px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: 1 }}>
          <p style={{ color: "#6b7280", marginBottom: "5px" }}>Welcome!</p>
          <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "10px" }}>
            Manage your <span style={{ color: "#2563eb" }}>Deals</span>
          </h2>
          <Button variant="primary" size="sm">Get Started</Button>
        </div>

        <div style={{ flex: 1, textAlign: "right" }}>
          <img
            src="/client-cover.png"
            alt="Deals Illustration"
            style={{ width: "80%", maxWidth: "400px" }}
          />
        </div>
      </div>
    </div>
  );
}










