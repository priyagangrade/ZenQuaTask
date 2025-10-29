import React from "react";
import { Accordion, Table } from "react-bootstrap";

export default function DealsList({ dealsData }) {
  if (!dealsData || dealsData.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "20px", background: "#fff", borderRadius: "8px" }}>
        No deals found
      </div>
    );
  }

  const groupedDeals = {};
  dealsData.forEach((deal) => {
    const key = deal.status || "Unknown";
    if (!groupedDeals[key]) {
      groupedDeals[key] = [];
    }
    groupedDeals[key].push(deal);
  });

  return (
    <Accordion defaultActiveKey="0">
      {Object.keys(groupedDeals).map((status, index) => {
        const deals = groupedDeals[status];
        const totalBudget = deals.reduce((sum, d) => sum + (Number(d.dealBudget) || 0), 0);

        return (
          <Accordion.Item eventKey={String(index)} key={index}>
            <Accordion.Header>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <b>{status}</b>
                <span style={{ fontSize: "13px", background: "#eee", padding: "2px 8px", borderRadius: "10px" }}>
                  {deals.length}
                </span>
                <span style={{ fontSize: "13px", background: "#f2f2ff", padding: "2px 8px", borderRadius: "10px" }}>
                  ${totalBudget.toLocaleString()}
                </span>
              </div>
            </Accordion.Header>

            <Accordion.Body>
              <Table bordered hover responsive>
                <thead style={{ background: "#f8f9fa" }}>
                  <tr>
                    <th>Client</th>
                    <th>Deal Name</th>
                    <th>Deal Budget</th>
                    <th>Assignee</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {deals.map((d) => (
                    <tr key={d.id}>
                      <td>{d.client || "-"}</td>
                      <td>{d.dealName || "-"}</td>
                      <td>${d.dealBudget ? d.dealBudget.toLocaleString() : "-"}</td>
                      <td>{d.assignee || "-"}</td>
                      <td>{d.date ? new Date(d.date).toLocaleDateString() : "-"}</td>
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
