import "./home.css";

// ===== IMPORT IMAGES =====
import knot from "../assets/knot.png";
import leftRing from "../assets/ring-left.png";
import rightRing from "../assets/ring-right.png";
import rocket from "../assets/rocket2.png";
import cloud from "../assets/cloud.png";
import call from "../assets/call.png";
import goal from "../assets/goal.png";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";
import icon4 from "../assets/icon4.png";
import icon5 from "../assets/icon5.png";
import about1 from "../assets/about1.png";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  return (
    <div className="home">

      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <div className="logo">Logo</div>

        <nav className="nav-links">
          <a className="active">Home</a>
          <a>Platform</a>
          <div className="dropdown">
      <span
        className="nav-link"
        onClick={() => setShowDropdown(!showDropdown)}
      >
        Solutions
      </span>

      {showDropdown && (
        <div className="dropdown-menu">
          <p>PreHire</p>
     <p
  onClick={(e) => {
    e.stopPropagation();
    console.log("CLICKED");        // should print
    navigate("/precollect");       // navigation
    setShowDropdown(false);
  }}
>
  PreCollect
</p>
          <p>PreSecure</p>
          <p>PreSchedule</p>
        </div>
      )}
    </div>
          <a>Contact Us</a>
          <a onClick={() => navigate("/AboutUs")} className="nav-link">Why Us</a></nav>

        <div className="nav-right">
          <span onClick={() => navigate("/signup")} className="nav-link">Sign up</span>
          <button className="demo-btn small">Request a Demo</button>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="hero">

        <h1>
          Unify Digital, Voice & Field Collections <br />
          on One AI-Powered Platform
        </h1>

        <p>
          Automate recovery workflows, assign agents intelligently, and close cases faster from first call to final settlement.
        </p>

        <button className="demo-btn">Request a Demo</button>

        <div className="hero-image">
          <img src={knot} alt="knot" />
        </div>

        {/* RINGS */}
        <img src={leftRing} className="ring left" />
        <img src={rightRing} className="ring right" />
        
        

      </section>

      {/* ================= CHALLENGE ================= */}
      
      <section className="challenge">
       
        <p className="section-tag">THE CHALLENGE</p>
    
        <div className="challenge-header">
          <h2>Traditional Debt Collection Is Holding You Back</h2>

          <p>
            Your teams are stuck chasing unreachable borrowers while managing spreadsheets and outdated systems.
            Calls go unanswered, messages pile up, and your collection rates stagnate despite higher costs.
          </p>
        </div>

        <div className="challenge-grid">

          <div className="card">
            <img src={rocket} />
            <p>Skyrocketing operational costs from manual calling and staffing</p>
          </div>

          <div className="card">
            <img src={call} />
            <p>Painfully low contact rates as borrowers dodge calls</p>
          </div>

          <div className="card">
            <img src={cloud} />
            <p>Compliance risks from untracked communication and notices</p>
          </div>

          <div className="card">
            <img src={goal} />
            <p>Inconsistent recovery results across agents and agencies</p>
          </div>

        </div>

      </section>

      {/* ================= SOLUTION ================= */}
      <section className="solution">
          
        <p className="section-tag">THE SOLUTION</p>

        <h2>AI-Powered Collections, Simplified</h2>
        
        <p className="solution-desc">
          XYZ Automates every stage of your debt recovery from data upload to payment reconciliation across voice, digital, and field operations.
        </p>

        <div className="solution-grid">
          
          <div className="solution-card">Automate Workflows</div>
          <div className="solution-card">AI-Powered Routing</div>
          <div className="solution-card">Omnichannel Outreach</div>
          <div className="solution-card">Audit, Roles & Compliance</div>
          <div className="solution-card">Payments & Settlements</div>
          <div className="solution-card">Notice & Legal Workflow</div>

        </div>

      </section>
      <section className="workflow">

        <p className="tag">WORKFLOW OVERVIEW</p>
        <h2>From Upload to Recovery, Fully Automated</h2>
        <p className="sub">
          Simplify every step of your collection process with AI-driven workflow engine.
        </p>

        {/* BACKGROUND IMAGE (ICON5) */}
        <img src={icon5} className="workflow-bg" alt="" />

        <div className="workflow-grid">

          {[1,2,3,4,5,6].map((num, i) => (
            <div key={i} className="workflow-card">
              <h3>{num}</h3>
              <h4>
                {[
                  "Upload Cases",
                  "Auto Assign",
                  "Engage Borrowers",
                  "Send Notices",
                  "Collect Payments",
                  "Analyse Results"
                ][i]}
              </h4>
              <p>
                {
                  [
                    "Securely upload default cases via API or Excel",
                    "Intelligent routing engine allocates cases",
                    "Omnichannel outreach via calls, WhatsApp",
                    "Generate and dispatch legal notices",
                    "Enable borrowers to pay via links",
                    "Real-time dashboards show recovery rates"
                  ][i]
                }
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* ================= WHO WE SERVE ================= */}
      <section className="serve">

        <p className="tag">WHO WE SERVE</p>
        <h2>Purpose-Built for the Lending Ecosystem</h2>

        <div className="serve-grid">

          <div className="serve-card">
            <div>
              <h4>Banks & NBFCs</h4>
              <p>Scale collections with automation and analytics</p>
            </div>
            <img src={icon1} />
          </div>

          <div className="serve-card">
            <div>
              <h4>Fintechs</h4>
              <p>Digital-first borrower engagement</p>
            </div>
            <img src={icon2} />
          </div>

          <div className="serve-card tall">
            <img src={icon3}/>
            <div>
              <h4>Agencies</h4>
              <p>Manage multi-tenant portfolios</p>
            </div>
          </div>

          <div className="serve-card wide">
            <img src={icon4} />
            <div>
              <h4>Legal Teams</h4>
              <p>Generate notices and manage filings securely</p>
            </div>
          </div>
        </div>
      </section>
    <section className="advantages">

        <p className="tag">KEY ADVANTAGES</p>
        <h2>The Smarter Way to Recover Debt</h2>

        <p className="sub">
          Built by engineers and compliance experts for Indian lenders — Avdait brings intelligence, automation,
          and empathy to debt recovery.
        </p>

        <div className="metrics">

          <div className="metric">
            <h3>40%</h3>
            <p>Faster Case Resolution</p>
          </div>

          <div className="divider"></div>

          <div className="metric">
            <h3>25%</h3>
            <p>Lower Operational Costs</p>
          </div>

          <div className="divider"></div>

          <div className="metric">
            <h3>2×</h3>
            <p>Higher Borrower Engagement</p>
          </div>

          <div className="divider"></div>

          <div className="metric">
            <h3>100%</h3>
            <p>Audit Transparency</p>
          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}
      <section className="cta">

        <div className="cta-content">
          <h3>The Smarter Way to Recover Debt</h3>

          <p>
            Built by engineers and compliance experts for Indian lenders XYZ brings intelligence,
            automation, and empathy to debt recovery.
          </p>

          <button className="demo-btn">Request a Demo</button>
        </div>

        <div className="cta-image">
          <img src={about1} alt="dashboard" />
        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">

        <div className="footer-grid">

          <div className="footer-left">
            <h3>LOGO</h3>
            <p>Sign up to receive updates</p>

            <div className="subscribe">
              <input placeholder="Enter your email" />
              <button>Submit</button>
            </div>

            <p className="location-title">Location</p>
            <p>Pune, Maharashtra</p>
          </div>

          <div>
            <h4>Company</h4>
            <p>About</p>
            <p>Contact Us</p>
          </div>

          <div>
            <h4>Products</h4>
            <p>PreHire</p>
            <p>PreSchool</p>
            <p>PreSecure</p>
            <p>PreSchedule</p>
          </div>

          <div>
            <h4>Legal</h4>
            <p>Privacy policy</p>
            <p>Terms of service</p>
            <p>Security</p>
          </div>

        </div>

        <div className="footer-bottom">
          © 2025 Precollect all rights reserved
        </div>

      </footer>

    

    

    </div>
  );
};

export default Home;