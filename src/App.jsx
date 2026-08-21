import "./App.css";
import governmentLogo from "../images.png";
import pmImage from "./images.jpeg";
import { useState } from "react";

function App() {
  const [fontSize, setFontSize] = useState(16);
  const [state, setState] = useState("");
  const [field, setField] = useState("");
  const [duration, setDuration] = useState("");
  const [showEligibility, setShowEligibility] = useState(false);

  const increaseFont = () => {
    setFontSize((size) => Math.min(size + 2, 22));
  };

  const decreaseFont = () => {
    setFontSize((size) => Math.max(size - 2, 12));
  };

  const checkEligibility = () => {
    setShowEligibility(true);
  };

  return (
    <div className="page" style={{ fontSize: `${fontSize}px` }}>

      {/* GOVERNMENT BAR */}
      <div className="top-bar">

        <img
          src={governmentLogo}
          alt="Government of India"
          className="government-logo"
        />

        <div className="top-right">
          <button onClick={decreaseFont}>-A</button>
          <button onClick={() => setFontSize(16)} className="font-box">
            A
          </button>
          <button onClick={increaseFont}>A+</button>

          <span>| Toll Free: 14472</span>
          <span>| support@example.gov.in</span>

          <select>
            <option>English</option>
            <option>हिंदी</option>
            <option>मराठी</option>
          </select>
        </div>

      </div>


      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          <span>🇮🇳</span>
          <strong>myBharat</strong>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#opportunities">Opportunities</a>
          <a href="#how">How It Works</a>
          <a href="#updates">Updates</a>
          <a href="#resources">Resources</a>

          <button className="sign-in">
            Sign In
          </button>

          <button className="register">
            Register Now
          </button>
        </div>

      </nav>


     {/* HERO SECTION */}
<section className="hero" id="home">

  <div className="hero-container">

    {/* LEFT - PM IMAGE */}
    <div className="pm-image-container">
      <img
        src={pmImage}
        alt="Prime Minister"
        className="pm-image"
      />
    </div>

    {/* RIGHT - CONTENT */}
    <div className="hero-content">

      <span className="hero-tag">
        🇮🇳 Empowering India's Youth
      </span>

      <h1>
        Prime Minister
        <br />
        <span>Internship Scheme</span>
      </h1>

      <p>
        Discover meaningful internship opportunities with leading
        organisations across Bharat.
      </p>

      <div className="hero-buttons">

        <button className="primary-btn">
          Apply Now →
        </button>

        <button
          className="secondary-btn"
          onClick={checkEligibility}
        >
          Check Eligibility
        </button>

      </div>

    </div>

  </div>

</section>

      {/* STATISTICS */}
      <section className="stats">

        <div className="stat-card">
          <h2>1,25,000+</h2>
          <p>Internship Opportunities</p>
        </div>

        <div className="stat-card">
          <h2>500+</h2>
          <p>Partner Companies</p>
        </div>

        <div className="stat-card">
          <h2>28</h2>
          <p>States & UTs</p>
        </div>

        <div className="stat-card">
          <h2>50+</h2>
          <p>Industry Sectors</p>
        </div>

      </section>


      {/* INTERNSHIP FINDER */}
      <section className="finder" id="opportunities">

        <div className="section-heading">
          <span>EXPLORE OPPORTUNITIES</span>

          <h2>
            Find Your Internship
          </h2>

          <p>
            Discover opportunities based on your interests and location.
          </p>
        </div>

        <div className="finder-box">

          <div className="input-group">
            <label>Interested Field</label>

            <select
              value={field}
              onChange={(e) => setField(e.target.value)}
            >
              <option value="">Select field</option>
              <option>Information Technology</option>
              <option>Finance</option>
              <option>Healthcare</option>
              <option>Manufacturing</option>
              <option>Agriculture</option>
              <option>Marketing</option>
              <option>Research</option>
              <option>Design</option>
            </select>
          </div>


          <div className="input-group">
            <label>State</label>

            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
            >
              <option value="">Select state</option>
              <option>Maharashtra</option>
              <option>Gujarat</option>
              <option>Karnataka</option>
              <option>Delhi</option>
              <option>Tamil Nadu</option>
              <option>Telangana</option>
            </select>
          </div>


          <div className="input-group">
            <label>Duration</label>

            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="">Select duration</option>
              <option>3 Months</option>
              <option>6 Months</option>
              <option>12 Months</option>
            </select>
          </div>


          <button className="find-btn">
            Find Opportunities
          </button>

        </div>

      </section>


      {/* ELIGIBILITY */}
      <section className="eligibility">

        <div className="eligibility-content">

          <span>AM I ELIGIBLE?</span>

          <h2>
            Start Your Journey Today
          </h2>

          <p>
            Check your eligibility and discover opportunities
            designed for India's young talent.
          </p>

          <button
            className="primary-btn"
            onClick={checkEligibility}
          >
            Check Eligibility →
          </button>

          {showEligibility && (
            <div className="eligibility-result">
              ✅ You can check available internships based on
              your profile.
            </div>
          )}

        </div>

      </section>


      {/* INDIA OPPORTUNITIES */}
      <section className="india-section">

        <div className="section-heading">

          <span>OPPORTUNITIES ACROSS BHARAT</span>

          <h2>
            Explore by State
          </h2>

          <p>
            Internship opportunities are available across India.
          </p>

        </div>

        <div className="india-content">

          <div className="india-map">
            🇮🇳
            <span>India</span>
          </div>

          <div className="state-cards">

            <div className="state-card">
              <h3>Maharashtra</h3>
              <p>2,450 Opportunities</p>
            </div>

            <div className="state-card">
              <h3>Karnataka</h3>
              <p>2,120 Opportunities</p>
            </div>

            <div className="state-card">
              <h3>Gujarat</h3>
              <p>1,850 Opportunities</p>
            </div>

            <div className="state-card">
              <h3>Tamil Nadu</h3>
              <p>2,000 Opportunities</p>
            </div>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS */}
      <section className="how" id="how">

        <div className="section-heading">

          <span>SIMPLE PROCESS</span>

          <h2>
            How It Works
          </h2>

        </div>

        <div className="steps">

          <div className="step">
            <div>01</div>
            <h3>Register</h3>
            <p>Create your account.</p>
          </div>

          <div className="step">
            <div>02</div>
            <h3>Complete Profile</h3>
            <p>Add your education and skills.</p>
          </div>

          <div className="step">
            <div>03</div>
            <h3>Find Internship</h3>
            <p>Explore suitable opportunities.</p>
          </div>

          <div className="step">
            <div>04</div>
            <h3>Apply</h3>
            <p>Submit your application.</p>
          </div>

          <div className="step">
            <div>05</div>
            <h3>Get Selected</h3>
            <p>Begin your internship journey.</p>
          </div>

        </div>

      </section>


      {/* IMPORTANT DATES */}
      <section className="dates">

        <div className="section-heading">

          <span>PLAN AHEAD</span>

          <h2>
            Important Dates
          </h2>

        </div>

        <div className="timeline">

          <div className="timeline-item">
            <strong>01 AUG</strong>
            <h3>Registration Opens</h3>
          </div>

          <div className="timeline-item">
            <strong>15 SEP</strong>
            <h3>Application Deadline</h3>
          </div>

          <div className="timeline-item">
            <strong>20 SEP</strong>
            <h3>Shortlisting</h3>
          </div>

          <div className="timeline-item">
            <strong>01 OCT</strong>
            <h3>Internships Begin</h3>
          </div>

        </div>

      </section>


      {/* LATEST UPDATES */}
      <section className="updates" id="updates">

        <div className="section-heading">

          <span>STAY INFORMED</span>

          <h2>
            Latest Updates
          </h2>

        </div>

        <div className="update-list">

          <div className="update">
            🔔 New internship opportunities have been added.
            <span>View →</span>
          </div>

          <div className="update">
            🔔 Registration process updated.
            <span>View →</span>
          </div>

          <div className="update">
            🔔 New partner organisations have joined.
            <span>View →</span>
          </div>

          <div className="update">
            🔔 Internship categories expanded.
            <span>View →</span>
          </div>

        </div>

      </section>


      {/* FOOTER */}
      <footer>

        <div className="footer-logo">
          🇮🇳 <strong>myBharat</strong>
        </div>

        <p>
          Empowering India's youth through meaningful opportunities.
        </p>

        <div className="footer-links">
          Privacy Policy | Accessibility | Contact Us | Sitemap
        </div>

        <p className="copyright">
          © 2026 Government of India. All Rights Reserved.
        </p>

      </footer>


      {/* FLOATING ASSISTANT */}
      <button className="assistant">
        💬
      </button>

    </div>
  );
}

export default App;