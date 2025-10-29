import React, { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function TopNavigation() {
  const [activeLink, setActiveLink] = useState("Dashboard");

  const handleClick = (page) => {
    setActiveLink(page);
  };


  const linkStyle = {
    color: "#555",
    textDecoration: "none",
    cursor: "pointer",
    padding: "5px 8px",
    borderRadius: "6px",
    userSelect: "none",
  };

 
  const activeStyle = {
    background: "#2563eb",
    color: "#fff",
  };

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand
          style={{ fontWeight: "bold", cursor: "pointer", userSelect: "none" }}
          onClick={() => handleClick("Home")}
        >
          <span style={{ color: "#2563eb" }}>Roster</span> Grid
        </Navbar.Brand>

        <Nav className="ms-auto" style={{ gap: "15px", alignItems: "center" }}>
          {["Dashboard", "Communications", "CRM", "Contracts", "Settings"].map(
            (item) => (
              <div
                key={item}
                onClick={() => handleClick(item)}
                style={{
                  ...linkStyle,
                  ...(activeLink === item ? activeStyle : {}),
                }}
              >
                {item}
              </div>
            )
          )}

          <div
            onClick={() => handleClick("Profile")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
              userSelect: "none",
              ...(activeLink === "Profile" ? activeStyle : {}),
            }}
          >
            <span style={{ color: activeLink === "Profile" ? "#fff" : "#555" }}>
              Michael
            </span>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background:
                  activeLink === "Profile" ? "#fff" : "#2563eb",
                color: activeLink === "Profile" ? "#2563eb" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "14px",
                fontWeight: "bold",
              }}
            >
              M
            </div>
          </div>
        </Nav>
      </Container>
    </Navbar>
  );
}

