import React from "react";
import { Button, ButtonGroup } from "react-bootstrap";

export default function DealsHeader({ selectedTab, setSelectedTab, onReset }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
      <ButtonGroup>
        <Button
          variant={selectedTab === "myDeals" ? "primary" : "outline-primary"}
          onClick={() => setSelectedTab("myDeals")}
        >
          My Deals
        </Button>

        <Button
          variant={selectedTab === "allDeals" ? "primary" : "outline-primary"}
          onClick={() => setSelectedTab("allDeals")}
          style={{ marginLeft: "5px" }}
        >
          All Clients
        </Button>
      </ButtonGroup>

      <Button
        variant="outline-secondary"
        size="sm"
        onClick={onReset}
      >
        Clear
      </Button>
    </div>
  );
}






