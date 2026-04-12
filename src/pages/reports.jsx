import React from "react";
import "./reports.css";
import { FiSearch, FiBell, FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Reports = () => {
  const navigate = useNavigate();
  const campaigns = [
    {
      name: "S3 Overdue Recovery",
      date: "Oct 12, 2023",
      strategy: "Final warning",
      total: 340,
      rate: "92.5%",
      status: "Running",
    },
    {
      name: "September reminders",
      date: "Sept 2, 2023",
      strategy: "Gentle Reminder",
      total: 850,
      rate: "94.5%",
      status: "Completed",
    },
    {
      name: "High Risk Accounts",
      date: "Aug 20, 2023",
      strategy: "Overdue Alert",
      total: 479,
      rate: "88.4%",
      status: "Completed",
    },
    {
      name: "Early Stage Outreach",
      date: "Aug 8, 2023",
      strategy: "First Reminder",
      total: 2100,
      rate: "44.4%",
      status: "Failed",
    },
    {
      name: "High Risk Accounts",
      date: "July 27, 2023",
      strategy: "Final Warning",
      total: 560,
      rate: "95.1%",
      status: "Completed",
    },
  ];

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">Precollect</div>

       <nav>
          <a>User Management</a>
          <a>Communication Setting</a>
          <a>Upload Borrower List</a>
          <a onClick={() => navigate("/precollect")}>
              Accounts
          </a>
          <a>Collection Strategy</a>
          <a onClick={() => navigate("/campaignAnalytics")}>
              Campaign Analytics
          </a>
          <a className="active">Reports</a>
          <a>Borrower List</a>
          <a>Site Visit</a>
        </nav>

        <div className="bottom-section">
          <div>Setting</div>
          <div className="email">precollect@gmail.com</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">
        {/* Topbar */}
        <div className="topbar">
          <div></div>
          <div className="top-icons">
            <FiSearch />
            <FiBell />
            {/* Profile Placeholder */}
            <div className="profile-placeholder">U</div>
          </div>
        </div>

        {/* Header */}
        <div className="header">
          <div>
            <h1>Campaigns</h1>
            <p>Manage and track your collection campaigns history</p>
          </div>
          <button className="new-btn">+ New Campaign</button>
        </div>

        {/* Table */}
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Campaign Name</th>
                <th>Date Created</th>
                <th>Strategy</th>
                <th>Total Sent</th>
                <th>Delivery Rate</th>
                <th>Status</th>
                <th>View Reports</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.date}</td>
                  <td>{item.strategy}</td>
                  <td>{item.total}</td>
                  <td>{item.rate}</td>
                  <td>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="view-link">View Report</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <span>Showing 1-5 of 24 entries</span>
            <div className="page-controls">
              <button>Previous</button>
              <span className="page active">1</span>
              <span className="page">2</span>
              <span className="page">3</span>
              <span>...</span>
              <span className="page">12</span>
              <button>Next</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reports;
