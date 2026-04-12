import "./precollect.css";
import { useNavigate } from "react-router-dom";


export default function Precollect() {
  const navigate = useNavigate();
  return (
    <div className="accounts-root">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="brand">Precollect</h2>

        <nav>
          <a>User Management</a>
          <a>Communication Setting</a>
          <a>Upload Borrower List</a>
          <a className="active">Accounts</a>
          <a>Collection Strategy</a>
          <a onClick={() => navigate("/campaignAnalytics")}>Campaign Analytics</a>
          <a onClick={() => navigate("/reports")}>Reports</a>
          <a>Borrower List</a>
          <a>Site Visit</a>
        </nav>

        <div className="sidebar-footer">
          <span>precollect@gmail.com</span>
        </div>
      </aside>

      {/* MAIN */}
      <main className="accounts-main">

        {/* HEADER */}
        <header className="topbar">
          <h1>Verify Uploading Data</h1>

          <div className="top-actions">
            <button className="outline">Re-Upload File</button>
            <button className="primary">Accept & Continue</button>
          </div>
        </header>

        <p className="subtitle">
          Review the data analysis before finalising the import
        </p>

        {/* STATS */}
        <section className="stats">

          <div className="stat-card">
            <p>Total Records Found</p>
            <h2>1280</h2>
            <span className="pill success">Ready to import</span>
          </div>

          <div className="stat-card">
            <p>Duplicates Removed</p>
            <h2>42</h2>
            <span className="pill neutral">Auto Cleaned</span>
          </div>

          <div className="stat-card">
            <p>Incorrect Records Found</p>
            <h2 className="warn">15</h2>
            <span className="pill danger">Action Required</span>
          </div>

        </section>

        {/* TABLE */}
        <section className="table-card">

          <div className="table-header">
            <h3>Data Preview</h3>

            <div>
              <button className="outline small">Clear Data</button>
              <button className="outline small">Filter Data</button>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>ROW</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>PHONE NUMBER</th>
                <th>DEBT AMOUNT</th>
                <th>STATUS</th>
                <th>DUE DATE</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>1</td>
                <td>Riya Arora</td>
                <td>RiyaArora@gmail.com</td>
                <td>+91 8604907281</td>
                <td>₹ 34,000</td>
                <td className="ok">Valid</td>
                <td>9th Jan, 2026</td>
              </tr>

              <tr>
                <td>2</td>
                <td>Ahaan Bedi</td>
                <td>Ahaan200@gmail.com</td>
                <td>+91 8938727281</td>
                <td>₹ 12,98,000</td>
                <td className="bad">Invalid email</td>
                <td>29th Feb, 2026</td>
              </tr>

              <tr>
                <td>3</td>
                <td>Ashish Sai</td>
                <td>ashish8765@gmail.com</td>
                <td>+91 8204907888</td>
                <td>₹ 20,060</td>
                <td className="ok">Valid</td>
                <td>2nd Mar, 2026</td>
              </tr>
            </tbody>
          </table>

          <div className="table-footer">
            <span>Showing 1-5 of 149 Rows</span>

            <div className="pager">
              <button>{"<"}</button>
              <button>{">"}</button>
            </div>
          </div>

        </section>

      </main>
    </div>
  );
}
