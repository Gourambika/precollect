import "../App.css";
import building from "../assets/building.png";
import about1 from "../assets/about1.png";
import rocket1 from "../assets/rocket1.png";
import eye from "../assets/eye.png";
import rocket2 from "../assets/rocket2.png";
import call from "../assets/call.png";
import goal from "../assets/goal.png";
import cloud from "../assets/cloud.png";
import { Link } from "react-router-dom";
import { useState } from "react";



function AboutUs() {
  const [showSolutions, setShowSolutions] = useState(false);
  return (
    <div className="about-wrapper">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Logo</div>

        <ul className="nav-links">
          <li>
  <Link to="/">Home</Link>
</li>
          <li><Link to="/platform">Platform</Link></li>
          <li className="solutions-item" onClick={() => setShowSolutions(!showSolutions)}>
            Solutions {showSolutions && (
    <ul className="solutions-dropdown">
      <li>Prehire</li>
      <li><Link to="/precollect" className="solutions-link">Precollect</Link></li>
      <li>Presecure</li>
      <li>Preschedule</li>
    </ul>
  )}
</li>


          <li>Contact Us</li>
          <li className="pill">Why Us</li>
        </ul>


        <div className="nav-actions">
          <Link to="/signup">
            <button className="demo-btn">Signup</button>
          </Link>

          <button className="demo-btn">Request a Demo</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>
          Transforming Debt Recovery Through <br />
          Intelligence & Automation
        </h1>
        <p>
          We help financial institutions, NBFCs, fintechs, and recovery agencies
          streamline collections with AI-powered workflows, automation, and
          complete operational visibility.
        </p>
      </section>

      {/* IMAGE */}
      <section className="image-section">
        <img src={building} alt="Building" />
      </section>

      {/* STORY */}
      <section className="story">
        <span className="tag">WHO WE ARE</span>
        <h2>Our Story</h2>
        <p>
          Debt recovery has long been inefficient, manual, and prone to
          operational leakage. We built our platform to fix that. What began as a
          simple workflow engine has evolved into a multi-module, multi-tenant
          recovery ecosystem trusted by teams of all sizes. Today, we combine AI
          decisioning, automation, and compliance-first architecture to deliver
          faster recoveries, reduced operational cost, and better customer
          outcomes.
        </p>
      </section>

      {/* MISSION & VISION */}
      <section className="mission-vision">
        <div className="mv-card">
          <div className="mv-title">
            <div className="icon-placeholder">
              <img src={rocket1} alt="rocket1"/>
            </div>
            <span>Our Mission</span>
          </div>
          <p>
            To make debt recovery efficient, compliant, transparent, and
            data-driven for every lender and agency.
          </p>
        </div>

        <div className="mv-card">
          <div className="mv-title">
            <div className="icon-placeholder">
              <img src={eye} alt="eye"/>
            </div>
            <span>Our Vision</span>
          </div>
          <p>
            A world where collections are powered by smart automation, human
            empathy, and regulatory integrity not manual follow-ups and chaotic
            spreadsheets.
          </p>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-us">
        <span className="tag">WHY US</span>
        <h2>What Makes Us Different</h2>

        <div className="why-grid">
          <div className="why-card">
            <div className="icon-placeholder small">
              <img src={rocket2} alt="rocket2"/>
            </div>
            <p>
              <strong>AI-Driven Workflows</strong> – Automated stage transitions,
              prioritisation, and next-best-action recommendations.
            </p>
          </div>

          <div className="why-card">
            <div className="icon-placeholder small">
              <img src={call} alt="call"/>
            </div>
            <p>
              <strong>Unified Communication Layer</strong> – Calls, SMS,
              WhatsApp, Email, IVR — logged in one place.
            </p>
          </div>

          <div className="why-card">
            <div className="icon-placeholder small">
              <img src={goal} alt="goal"/>
            </div>
            <p>
              <strong>Real-Time Analytics</strong> – KPIs, agent scorecards,
              recovery trends, and performance dashboards.
            </p>
          </div>

          <div className="why-card">
            <div className="icon-placeholder small">
              <img src={cloud} alt="cloud"/>
            </div>
            <p>
              <strong>Full Lifecycle Coverage</strong> – From onboarding →
              calling → field visits → notice → legal → settlement → closure.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values">
        <span className="tag">OUR PURPOSE</span>
        <h2>Our Values</h2>
      </section>

      <section className="values-list">
        <span>Transparency</span>
        <span className="divider"></span>
        <span>Compliance-First</span>
        <span className="divider"></span>
        <span>Customer Empathy</span>
        <span className="divider"></span>
        <span>Innovation</span>
        <span className="divider"></span>
        <span>Reliability</span>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-content">
          <h3>The Smarter Way to Recover Debt</h3>
          <p>
            Built by engineers and compliance experts for Indian lenders XYZ
            brings intelligence, automation, and empathy to debt recovery.
          </p>
          <button className="cta-btn">Request a Demo</button>
        </div>

        <div className="cta-visual">
          <img src={about1} alt="Dashboard Illustration" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-col">
            <h4>LOGO</h4>
            <p>Sign up to receive updates</p>
            <div className="subscribe">
              <input type="email" placeholder="Enter your email" />
              <button>Submit</button>
            </div>
            <div className="location">
              <h3>Location</h3>
              <p>Pune, Maharashtra</p>
            </div>

          </div>

          <div className="footer-col">
            <h5>Company</h5>
            <p>About</p>
            <p>Contact Us</p>
          </div>

          <div className="footer-col">
            <h5>Products</h5>
            <p>PreHire</p>
            <p>PreSchool</p>
            <p>PreSecure</p>
            <p>PreSchedule</p>
          </div>

          <div className="footer-col">
            <h5>Legal</h5>
            <p>Privacy policy</p>
            <p>Terms of service</p>
            <p>Security</p>
          </div>
        </div>

        <div className="footer-bottom">
          ©2025 Precollect all rights reserved
        </div>
      </footer>
    </div>
  );
}

export default AboutUs;
