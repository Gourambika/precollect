import "./login.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import loginVisual from "../assets/signup-visual.png";
import google from "../assets/google.png";
import facebook from "../assets/facebook.png";
import microsoft from "../assets/microsoft.png";

function Login() {
  const [activeTab, setActiveTab] = useState("email");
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

        <h1>Welcome back!</h1>
        <p className="subtitle">
          Sign in to access your collections workspace
        </p>

        {/* TABS */}
        <div className="tabs">
          <span
            className={activeTab === "email" ? "active" : ""}
            onClick={() => setActiveTab("email")}
          >
            EMAIL
          </span>
          <span
            className={activeTab === "phone" ? "active" : ""}
            onClick={() => setActiveTab("phone")}
          >
            PHONE NUMBER
          </span>
          <span
            className={activeTab === "employee" ? "active" : ""}
            onClick={() => setActiveTab("employee")}
          >
            EMPLOYEE ID
          </span>
        </div>

        {/* INPUTS */}
        {activeTab === "email" && (
          <>
            <label>Email address</label>
            <input type="email" placeholder="Enter your email" />
          </>
        )}

        {activeTab === "phone" && (
          <>
            <label>Phone number</label>
            <input type="tel" placeholder="Enter your phone number" />
          </>
        )}

        {activeTab === "employee" && (
          <>
            <label>Employee ID</label>
            <input type="text" placeholder="Enter your employee ID" />
            <label>Company Code</label>
            <input type ="text" placeholder="enter company code"/>
          </>
        )}

        <label>Password</label>
        <input type="password" placeholder="Enter your password" />

        <p className="forgot">Forgot Password?</p>

        <button className="login-btn">Login</button>

        <p className="text">
          New here? <Link to="/signup">sign up</Link>
        </p>

        <p className="or">OR</p>

        <div className="socials">
          <img src={google} alt="google" />
          <img src={facebook} alt="facebook" />
          <img src={microsoft} alt="microsoft" />
        </div>
      </div>
    </div>
  );
}

export default Login;