import "./login.css"; // reuse same layout styles
import { Link } from "react-router-dom";
import loginVisual from "../assets/signup-visual.png";

export default function Admin() {
  return (
    <div className="login-container">
      {/* LEFT IMAGE */}
      <div className="login-visual">
        <img src={loginVisual} alt="visual" />
        <h2>
          Digitising Debt <br />
          Resolution for the <br />
          Modern Enterprise
        </h2>
      </div>

      {/* RIGHT FORM */}
      <div className="login-form">
        <p className="logo">LOGO</p>

        <h1>Create Company Account</h1>
        <p className="subtitle">
          Set up your organization profile and get started
          with your collections platform.
        </p>

        <label>Company Name</label>
        <input type="text" />

        <label>Company Logo Upload</label>
        <input type="file" />

        <label>Industry Type</label>
        <input type="text" />

        <label>Contact Person Name</label>
        <input type="text" />

        <label>Email</label>
        <input type="email" />

        <label>Phone Number</label>
        <input type="tel" />

        <label>Address</label>
        <input type="text" />

        <button className="login-btn">Sign Up</button>

        <p className="text">
          Already have an account? <Link to="/login">login</Link>
        </p>
      </div>
    </div>
  );
}
