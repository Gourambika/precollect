import "./campaignAnalytics.css";
import { FiUsers, FiSettings, FiUpload, FiFileText, FiFolder, FiBarChart2, FiBookOpen, FiMapPin } from "react-icons/fi";
import { AiOutlineDownload } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

const CampaignAnalytics = () => {
  const navigate = useNavigate();
  return (
    <div className="campaign-wrapper">

      {/* Sidebar */}
      <div className="sidebar">
        <h2 className="logo">Precollect</h2>

        <nav>
          <a>User Management</a>
          <a>Communication Setting</a>
          <a>Upload Borrower List</a>
          <a onClick={() => navigate("/precollect")}>
              Accounts
          </a>
          <a>Collection Strategy</a>
          <a className="active">Campaign Analytics</a>
          <a onClick={() => navigate("/reports")}>
              Reports
          </a>
          <a>Borrower List</a>
          <a>Site Visit</a>
        </nav>

        <div className="bottom">
          <p>⚙ Setting</p>
          <div className="profile">
            <span className="avatar">X</span>
            <p>precollect@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">

        <div className="topbar">
          <div></div>
          <div className="icons">
            <span>🔍</span>
            <span>🔔</span>
            <div className="profile-placeholder">X</div>
          </div>
        </div>

        <div className="header-section">
          <div>
            <h1>Campaign Analytics</h1>
            <p>Please review campaign details and preview messages before launching.</p>
          </div>

          <button className="download-btn">
            <AiOutlineDownload /> Download Report CSV
          </button>
        </div>

        {/* Sending Campaign */}
        <div className="progress-card">
          <h3>Sending Campaign</h3>
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
          <div className="progress-info">
            <span>Estimated Completion - 12 Mins Remaining</span>
            <span>45%</span>
          </div>
        </div>

        {/* Stats */}
        <div className="stats">
          <div className="stat-card">
            <p>Total Sent</p>
            <h2>246</h2>
            <span>Processing</span>
          </div>

          <div className="stat-card">
            <p>Delivered</p>
            <h2>148</h2>
          </div>

          <div className="stat-card">
            <p>Failed / Bounced</p>
            <h2>32</h2>
          </div>

          <div className="stat-card">
            <p>Pending</p>
            <h2>87</h2>
          </div>
        </div>

        {/* Charts Section */}
        {/* Charts Section */}
<div className="charts">

  {/* Bar Chart */}
  <div className="chart-card">
    <h3>Delivered Vs Failed</h3>

    <ResponsiveContainer width="100%" height={250}>
      <BarChart
        data={[
          { name: "Pending", value: 87 },
          { name: "Processing", value: 120 },
          { name: "Delivered", value: 246 },
          { name: "Sent", value: 150 },
          { name: "Queued", value: 60 },
          { name: "Failed", value: 32 },
        ]}
      >
        <XAxis dataKey="name" stroke="#aab4ff" />
        <YAxis stroke="#aab4ff" />
        <Tooltip />
        <Bar dataKey="value" fill="#7c9cff" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>

    <p className="chart-footer">
      Comparison Of Successful Deliveries Versus Bounces
    </p>
  </div>


  {/* Line Chart */}
  <div className="chart-card">
    <h3>Hourly Delivered Trend</h3>

    <ResponsiveContainer width="100%" height={250}>
      <LineChart
        data={[
          { time: "9AM", value: 20 },
          { time: "10AM", value: 60 },
          { time: "11AM", value: 55 },
          { time: "12PM", value: 90 },
          { time: "1PM", value: 140 },
        ]}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#2a365f" />
        <XAxis dataKey="time" stroke="#aab4ff" />
        <YAxis stroke="#aab4ff" />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#8b5cf6"
          strokeWidth={3}
          dot={{ r: 5 }}
        />
      </LineChart>
    </ResponsiveContainer>

  </div>

</div>


      </div>
    </div>
  );
};

export default CampaignAnalytics;
