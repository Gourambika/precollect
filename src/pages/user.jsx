import "./user.css";
import { Link } from "react-router-dom";
import google from "../assets/google.png";
import facebook from "../assets/facebook.png";
import microsoft from "../assets/microsoft.png";
import heroImg from "../assets/signup-visual.png"; // PLACE IMAGE HERE
function User() {
  return (
    <div className="user-wrapper">
      {/* LEFT PANEL */}
      <div className="user-left">
        <div className="user-card">
          <img src={heroImg} alt="visual" />
          <div className="user-text">
          Digitising Debt <br/>
          Resolution for the <br/>
          Modern Enterprise
          </div>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="user-right">
        <div className="user-form">
          <div className="logo">LOGO</div>

          <h2>Create an account</h2>
          <p className="subtitle">
            Set up your organization profile and get started
            with your collections platform.
          </p>

          <label>Email address/ phone number/ employee ID</label>
          <input type="text" />

          <label>Password</label>
          <input type="password" />
          <button className="login-btn">signup</button>
          <p className="login-text">
            Already have an account?<Link to="/login">Login</Link>
          </p>

          <div className="or">OR</div>

          <div className="social">
            <div className="icon google">
              <img src={google} alt="google"/>
            </div>
            <div className="icon facebook">
              <img src={facebook} alt="facebook"/>
            </div>
            <div className="icon microsoft">
              <img src={microsoft} alt="microsoft"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default User;
