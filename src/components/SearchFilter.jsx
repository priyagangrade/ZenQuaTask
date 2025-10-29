import React from "react";
import { Form, Row, Col } from "react-bootstrap";

export default function DealsFilters(props) {
  const {
    searchText,
    setSearchText,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    activeOnly,
    setActiveOnly,
    status,
    setStatus
  } = props;

  return (
    <div className="filter-box mb-3" style={{ background: "#fff", padding: "15px", borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }}>
      <Form>
        <Row className="align-items-center g-3">
          <Col md={4}>
            <Form.Control
              type="text"
              placeholder="Search deals or clients..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </Col>

          <Col md={2}>
            <div style={{ position: "relative" }}>
              {!startDate && (
                <label 
                  style={{ 
                    position: "absolute", 
                    top: "50%", 
                    left: "12px", 
                    transform: "translateY(-50%)",
                    color: "#6c757d", 
                    pointerEvents: "none", 
                    fontSize: "16px",
                    backgroundColor: "#fff",
                    padding: "0 4px"
                  }}
                >
                  From: dd/mm/yyyy
                </label>
              )}
              <Form.Control
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{ 
                  cursor: "pointer",
                  colorScheme: startDate ? "light" : "light"
                }}
              />
            </div>
          </Col>

          <Col md={2}>
            <div style={{ position: "relative" }}>
              {!endDate && (
                <label 
                  style={{ 
                    position: "absolute", 
                    top: "50%", 
                    left: "12px", 
                    transform: "translateY(-50%)",
                    color: "#6c757d", 
                    pointerEvents: "none", 
                    fontSize: "16px",
                    backgroundColor: "#fff",
                    padding: "0 4px"
                  }}
                >
                  To: dd/mm/yyyy
                </label>
              )}
              <Form.Control
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                style={{ 
                  cursor: "pointer",
                  colorScheme: endDate ? "light" : "light"
                }}
              />
            </div>
          </Col>

          <Col md={2}>
            <Form.Select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Negotiating">Negotiating</option>
              <option value="Kickback">Kickback</option>
              <option value="Closed">Closed</option>
            </Form.Select>
          </Col>

          <Col md={2} className="text-end">
            <Form.Check
              type="switch"
              id="active-switch"
              label="Active Only"
              checked={activeOnly}
              onChange={(e) => setActiveOnly(e.target.checked)}
            />
          </Col>
        </Row>
      </Form>
    </div>
  );
}

