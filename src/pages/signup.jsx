import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import loginVisual from "../assets/signup-visual.png"; // SAME image as login

export default function Signup() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (role === "user") {
      navigate("/user");
    }

    if (role === "admin") {
      navigate("/admin");
    }
  };

  return (
    <div className="login-container">
      {/* LEFT IMAGE SAME AS LOGIN */}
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

        <h1>Create Account</h1>
        <p className="subtitle">Select your role to continue</p>

        {/* DROPDOWN */}
        <label>Select Role</label>
        <select
          className="role-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Choose role</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          className="login-btn"
          disabled={!role}
          onClick={handleContinue}
        >
          Continue
        </button>

        <p className="text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
