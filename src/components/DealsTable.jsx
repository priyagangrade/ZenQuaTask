import React from "react";
import { Table, Accordion, Badge } from "react-bootstrap";

export default function DealsTable({ deals }) {
  if (!deals || deals.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "30px", background: "#fff", borderRadius: "8px" }}>
        No deals found
      </div>
    );
  }

  
  const groupedDeals = {};
  deals.forEach((deal) => {
    const key = deal.status || "Unknown";
    if (!groupedDeals[key]) {
      groupedDeals[key] = [];
    }
    groupedDeals[key].push(deal);
  });

  return (
    <Accordion defaultActiveKey="0">
      {Object.keys(groupedDeals).map((status, index) => {
        const dealsList = groupedDeals[status];

        return (
          <Accordion.Item eventKey={String(index)} key={index}>
            <Accordion.Header>
              {status}{" "}
              <Badge bg="secondary" style={{ marginLeft: "8px" }}>
                {dealsList.length}
              </Badge>
            </Accordion.Header>

            <Accordion.Body>
              <Table bordered hover responsive>
                <thead style={{ background: "#f8f9fa" }}>
                  <tr>
                    <th>Client</th>
                    <th>Deal Name</th>
                    <th>Budget</th>
                    <th>Assignee</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dealsList.map((deal, i) => (
                    <tr key={deal.id || i}>
                      <td>{deal.client || "-"}</td>
                      <td>{deal.dealName || "-"}</td>
                      <td>${deal.dealBudget ? deal.dealBudget.toLocaleString() : "-"}</td>
                      <td>{deal.assignee || "-"}</td>
                      <td>
                        <Badge
                          bg={
                            deal.status === "Negotiating"
                              ? "warning"
                              : deal.status === "Kickback"
                              ? "info"
                              : deal.status === "Completed"
                              ? "success"
                              : "secondary"
                          }
                        >
                          {deal.status || "-"}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Accordion.Body>
          </Accordion.Item>
        );
      })}
    </Accordion>
  );
}

