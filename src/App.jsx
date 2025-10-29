import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Header from "./components/Header";
import SearchFilter from "./components/SearchFilter";
import DealsList from "./components/DealsList";
import { allDeals } from "./data/dealsData";
import "./index.css";

export default function App() {
  const [deals, setDeals] = useState(allDeals);
  const [filteredDeals, setFilteredDeals] = useState(allDeals);
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [status, setStatus] = useState("");
  const [activeOnly, setActiveOnly] = useState(false);
  const [selectedTab, setSelectedTab] = useState("myDeals");

  useEffect(() => {
    let data = [...deals];

  
    if (search.trim() !== "") {
      data = data.filter(
        (item) =>
          item.client.toLowerCase().includes(search.toLowerCase()) ||
          item.dealName.toLowerCase().includes(search.toLowerCase())
      );
    }

  
    if (fromDate) {
      const from = new Date(fromDate);
      data = data.filter(
        (item) =>
          new Date(item.date).setHours(0, 0, 0, 0) >=
          from.setHours(0, 0, 0, 0)
      );
    }

 
    if (toDate) {
      const to = new Date(toDate);
      data = data.filter(
        (item) =>
          new Date(item.date).setHours(0, 0, 0, 0) <= to.setHours(0, 0, 0, 0)
      );
    }

   
    if (status) {
      data = data.filter((item) => item.status === status);
    }

   
    if (activeOnly) {
      data = data.filter((item) => item.active);
    }

    setFilteredDeals(data);
  }, [search, fromDate, toDate, status, activeOnly, deals]);

 
  const handleClear = () => {
    setSearch("");
    setFromDate("");
    setToDate("");
    setStatus("");
    setActiveOnly(false);
    setFilteredDeals(deals);
  };

  return (
    <div>
      <Navbar />
      <Hero />

      <div className="container mt-4">
        <Header
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          onReset={handleClear}
        />

        <SearchFilter
          searchText={search}
          setSearchText={setSearch}
          startDate={fromDate}
          setStartDate={setFromDate}
          endDate={toDate}
          setEndDate={setToDate}
          status={status}
          setStatus={setStatus}
          activeOnly={activeOnly}
          setActiveOnly={setActiveOnly}
        />

        <DealsList dealsData={filteredDeals} />
      </div>
    </div>
  );
}

