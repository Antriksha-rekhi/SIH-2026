import "./App.css";
import governmentLogo from "../images.png";
import pmImage from "./images.jpeg";
import { useState } from "react";

function App() {
  const [page, setPage] = useState("home");
  const [fontSize, setFontSize] = useState(16);

  const [profile, setProfile] = useState({
    linkedin: null,
    github: "",
    careerGoal: "",
    location: "",
  });

  const [analysisStep, setAnalysisStep] = useState(0);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const analysisMessages = [
    "Reading your LinkedIn profile...",
    "Analyzing GitHub projects...",
    "Identifying skills & interests...",
    "Finding your career direction...",
  ];

  const internships = [
    {
      id: 1,
      role: "AI / ML Intern",
      company: "Bharat Digital Technologies",
      match: 94,
      location: "Mumbai",
      duration: "6 Months",
      stipend: "₹25,000 / month",
      skills: ["Python", "Machine Learning", "Pandas", "Git", "PyTorch"],
      matchedSkills: ["Python", "Machine Learning", "Pandas", "Git"],
      gap: "PyTorch",
      goal: "Highly relevant",
      description:
        "Work with the AI and analytics team to develop machine learning solutions for real-world applications.",
      eligibility:
        "Students pursuing undergraduate or postgraduate studies in Computer Science, IT, AI/ML or related fields.",
    },
    {
      id: 2,
      role: "Software Development Intern",
      company: "Digital India Solutions",
      match: 89,
      location: "Pune",
      duration: "6 Months",
      stipend: "₹20,000 / month",
      skills: ["JavaScript", "React", "Git", "HTML", "CSS"],
      matchedSkills: ["JavaScript", "React", "Git", "HTML"],
      gap: "Advanced React",
      goal: "Highly relevant",
      description:
        "Build and maintain modern web applications supporting digital services.",
      eligibility:
        "Students with knowledge of web development and programming fundamentals.",
    },
    {
      id: 3,
      role: "Data Analytics Intern",
      company: "National Data Systems",
      match: 86,
      location: "Bengaluru",
      duration: "3 Months",
      stipend: "₹18,000 / month",
      skills: ["Python", "SQL", "Excel", "Data Analysis"],
      matchedSkills: ["Python", "Data Analysis"],
      gap: "SQL",
      goal: "Relevant",
      description:
        "Assist teams in analysing datasets and creating reports to support decision-making.",
      eligibility:
        "Students with an interest in data analytics, statistics or computer science.",
    },
  ];

  const increaseFont = () => {
    setFontSize((size) => Math.min(size + 2, 22));
  };

  const decreaseFont = () => {
    setFontSize((size) => Math.max(size - 2, 12));
  };

  const startProfile = () => {
    setPage("profile");
  };

  const handleLinkedIn = (e) => {
    setProfile({
      ...profile,
      linkedin: e.target.files[0],
    });
  };

  const analyzeProfile = () => {
    setPage("analysis");
    setAnalysisStep(0);

    let step = 0;

    const interval = setInterval(() => {
      step++;

      if (step < analysisMessages.length) {
        setAnalysisStep(step);
      } else {
        clearInterval(interval);

        setTimeout(() => {
          setPage("profileGenerated");
        }, 700);
      }
    }, 1000);
  };

  const editProfile = () => {
    setPage("profile");
  };

  const showRecommendations = () => {
    setPage("dashboard");
  };

  const viewDetails = (internship) => {
    setSelectedInternship(internship);
    setPage("details");
  };

  const applyNow = () => {
    setPage("application");
  };

  const submitApplication = () => {
    setApplicationSubmitted(true);
  };

  return (
    <div
      className="page"
      style={{ fontSize: `${fontSize}px` }}
    >
      {/* =========================
          GOVERNMENT BAR
      ========================= */}

      <div className="top-bar">
        <img
          src={governmentLogo}
          alt="Government of India"
          className="government-logo"
        />

        <div className="top-right">
          <button onClick={decreaseFont}>-A</button>

          <button
            onClick={() => setFontSize(16)}
            className="font-box"
          >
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

      {/* =========================
          NAVBAR
      ========================= */}

      <nav className="navbar">
        <div
          className="logo"
          onClick={() => setPage("home")}
        >
          <span>🇮🇳</span>
          <strong>PM Internship Scheme</strong>
        </div>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={() => setPage("profile")}>
            Find Internship
          </button>

          <button onClick={() => setPage("dashboard")}>
            Recommendations
          </button>

          <button onClick={() => setPage("updates")}>
            Updates
          </button>

          <button className="sign-in">
            Sign In
          </button>

          <button className="register">
            Register
          </button>
        </div>
      </nav>

      {/* =========================
          HOME
      ========================= */}

      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-container">
              <div className="pm-image-container">
                <img
                  src={pmImage}
                  alt="Prime Minister"
                  className="pm-image"
                />
              </div>

              <div className="hero-content">
                <span className="hero-tag">
                  🇮🇳 Government of India Initiative
                </span>

                <h1>
                  Prime Minister
                  <br />
                  <span>Internship Scheme</span>
                </h1>

                <p>
                  Discover meaningful internship opportunities
                  with leading organisations across Bharat.
                  Get personalised recommendations based on
                  your skills, education and career goals.
                </p>

                <div className="hero-buttons">
                  <button
                    className="primary-btn"
                    onClick={startProfile}
                  >
                    Get Started →
                  </button>

                  <button
                    className="secondary-btn"
                    onClick={() => setPage("how")}
                  >
                    How It Works
                  </button>
                </div>
              </div>
            </div>
          </section>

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

          <section className="intro-section">
            <div className="section-heading">
              <span>PERSONALISED INTERNSHIP DISCOVERY</span>

              <h2>
                Find Opportunities That Match You
              </h2>

              <p>
                Our recommendation system analyses your
                profile and helps identify internships aligned
                with your skills and career aspirations.
              </p>
            </div>

            <div className="feature-grid">
              <div className="feature-card">
                <div className="feature-icon">📄</div>
                <h3>Upload Your Profile</h3>
                <p>
                  Upload your LinkedIn profile and provide your
                  GitHub profile.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🧠</div>
                <h3>AI Profile Analysis</h3>
                <p>
                  Your education, skills, projects and interests
                  are identified from your profile.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3>Smart Recommendations</h3>
                <p>
                  Receive ranked internship recommendations
                  based on your profile.
                </p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Understand Your Match</h3>
                <p>
                  See your match percentage, strengths and
                  skill gaps for every opportunity.
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* =========================
          PROFILE INPUT
      ========================= */}

      {page === "profile" && (
        <section className="app-section">
          <div className="section-heading">
            <span>STEP 1 OF 4</span>

            <h2>Build Your Student Profile</h2>

            <p>
              Provide your information so we can identify
              suitable internship opportunities.
            </p>
          </div>

          <div className="form-card">
            <div className="form-group">
              <label>LinkedIn Profile PDF</label>

              <div className="upload-box">
                <div className="upload-icon">📄</div>

                <strong>
                  Upload your LinkedIn profile
                </strong>

                <p>
                  PDF format recommended
                </p>

                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleLinkedIn}
                />

                {profile.linkedin && (
                  <span className="file-name">
                    ✓ {profile.linkedin.name}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label>GitHub Profile URL</label>

              <input
                type="text"
                placeholder="https://github.com/username"
                value={profile.github}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    github: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Career Goal</label>

                <select
                  value={profile.careerGoal}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      careerGoal: e.target.value,
                    })
                  }
                >
                  <option value="">
                    Select career goal
                  </option>
                  <option>AI / Machine Learning</option>
                  <option>Software Development</option>
                  <option>Data Science</option>
                  <option>Cybersecurity</option>
                  <option>Finance</option>
                  <option>Marketing</option>
                  <option>Design</option>
                  <option>Research</option>
                </select>
              </div>

              <div className="form-group">
                <label>Preferred Location</label>

                <select
                  value={profile.location}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      location: e.target.value,
                    })
                  }
                >
                  <option value="">
                    Select location
                  </option>
                  <option>Mumbai</option>
                  <option>Pune</option>
                  <option>Bengaluru</option>
                  <option>Delhi</option>
                  <option>Hyderabad</option>
                  <option>Chennai</option>
                  <option>Any Location</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button
                className="secondary-dark-btn"
                onClick={() => setPage("home")}
              >
                ← Back
              </button>

              <button
                className="primary-btn"
                onClick={analyzeProfile}
              >
                Analyze My Profile →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =========================
          AI ANALYSIS
      ========================= */}

      {page === "analysis" && (
        <section className="analysis-section">
          <div className="analysis-card">
            <div className="ai-icon">🧠</div>

            <h2>Analysing Your Profile</h2>

            <p>
              Please wait while your profile is being
              processed.
            </p>

            <div className="analysis-list">
              {analysisMessages.map((message, index) => (
                <div
                  className={`analysis-item ${
                    index <= analysisStep
                      ? "completed"
                      : ""
                  }`}
                  key={message}
                >
                  <span>
                    {index <= analysisStep ? "✓" : "○"}
                  </span>

                  {message}
                </div>
              ))}
            </div>

            <div className="progress">
              <div
                className="progress-bar"
                style={{
                  width: `${
                    ((analysisStep + 1) /
                      analysisMessages.length) *
                    100
                  }%`,
                }}
              ></div>
            </div>
          </div>
        </section>
      )}

      {/* =========================
          GENERATED PROFILE
      ========================= */}

      {page === "profileGenerated" && (
        <section className="app-section">
          <div className="section-heading">
            <span>STEP 2 OF 4</span>

            <h2>Your AI-Generated Profile</h2>

            <p>
              Please review the information identified from
              your profile.
            </p>
          </div>

          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                A
              </div>

              <div>
                <h2>Student Profile</h2>
                <p>AI-generated profile summary</p>
              </div>
            </div>

            <div className="profile-grid">
              <div className="profile-item">
                <span>🎓 Education</span>
                <strong>
                  Undergraduate — Computer Science / IT
                </strong>
              </div>

              <div className="profile-item">
                <span>💻 Skills</span>
                <strong>
                  Python, JavaScript, React, Git, SQL
                </strong>
              </div>

              <div className="profile-item">
                <span>🚀 Projects</span>
                <strong>
                  Web Application, ML Project, GitHub Projects
                </strong>
              </div>

              <div className="profile-item">
                <span>🏆 Experience</span>
                <strong>
                  Academic Projects & Certifications
                </strong>
              </div>

              <div className="profile-item">
                <span>🎯 Career Interest</span>
                <strong>
                  {profile.careerGoal ||
                    "AI / Software Development"}
                </strong>
              </div>

              <div className="profile-item">
                <span>📍 Location Preference</span>
                <strong>
                  {profile.location || "Any Location"}
                </strong>
              </div>
            </div>

            <div className="confirm-box">
              <h3>Is this profile correct?</h3>

              <p>
                You can edit your information before viewing
                recommendations.
              </p>

              <div className="form-actions">
                <button
                  className="secondary-dark-btn"
                  onClick={editProfile}
                >
                  Edit Profile
                </button>

                <button
                  className="primary-btn"
                  onClick={showRecommendations}
                >
                  Confirm & View Recommendations →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================
          RECOMMENDATION DASHBOARD
      ========================= */}

      {page === "dashboard" && (
        <section className="app-section">
          <div className="dashboard-heading">
            <div>
              <span>STEP 3 OF 4</span>

              <h2>
                Recommended Internships
              </h2>

              <p>
                Opportunities ranked according to your profile.
              </p>
            </div>

            <div className="recommendation-score">
              🧠 AI Ranked
            </div>
          </div>

          <div className="dashboard-layout">
            <aside className="filters">
              <h3>Filters</h3>

              <label>Location</label>
              <select>
                <option>All Locations</option>
                <option>Mumbai</option>
                <option>Pune</option>
                <option>Bengaluru</option>
              </select>

              <label>Career Area</label>
              <select>
                <option>All Areas</option>
                <option>AI / ML</option>
                <option>Software</option>
                <option>Data</option>
              </select>

              <label>Duration</label>
              <select>
                <option>Any Duration</option>
                <option>3 Months</option>
                <option>6 Months</option>
                <option>12 Months</option>
              </select>
            </aside>

            <div className="recommendation-list">
              {internships.map((internship) => (
                <div
                  className="internship-card"
                  key={internship.id}
                >
                  <div className="match-score">
                    <strong>
                      {internship.match}%
                    </strong>
                    <span>Match</span>
                  </div>

                  <div className="internship-main">
                    <span className="government-tag">
                      Recommended
                    </span>

                    <h3>{internship.role}</h3>

                    <h4>{internship.company}</h4>

                    <div className="card-info">
                      <span>📍 {internship.location}</span>
                      <span>
                        🗓 {internship.duration}
                      </span>
                    </div>

                    <p>
                      <strong>
                        Skills matched:
                      </strong>{" "}
                      {internship.matchedSkills.length}/
                      {internship.skills.length}
                    </p>

                    <div className="skills-row">
                      {internship.matchedSkills.map(
                        (skill) => (
                          <span
                            className="skill matched"
                            key={skill}
                          >
                            ✓ {skill}
                          </span>
                        )
                      )}

                      <span className="skill gap">
                        ⚠ {internship.gap}
                      </span>
                    </div>

                    <div className="why-box">
                      <strong>
                        Why recommended?
                      </strong>

                      <p>
                        Your skills and career direction are
                        strongly aligned with this internship.
                      </p>
                    </div>

                    <button
                      className="details-btn"
                      onClick={() =>
                        viewDetails(internship)
                      }
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================
          DETAILS
      ========================= */}

      {page === "details" && selectedInternship && (
        <section className="app-section">
          <button
            className="back-link"
            onClick={() => setPage("dashboard")}
          >
            ← Back to Recommendations
          </button>

          <div className="details-card">
            <div className="details-top">
              <div>
                <span className="government-tag">
                  AI Recommended
                </span>

                <h1>
                  {selectedInternship.role}
                </h1>

                <h3>
                  {selectedInternship.company}
                </h3>
              </div>

              <div className="large-match">
                {selectedInternship.match}%
                <span>Match</span>
              </div>
            </div>

            <div className="details-info-grid">
              <div>
                <span>📍 Location</span>
                <strong>
                  {selectedInternship.location}
                </strong>
              </div>

              <div>
                <span>🗓 Duration</span>
                <strong>
                  {selectedInternship.duration}
                </strong>
              </div>

              <div>
                <span>💰 Stipend</span>
                <strong>
                  {selectedInternship.stipend}
                </strong>
              </div>
            </div>

            <div className="details-section">
              <h2>About the Internship</h2>
              <p>
                {selectedInternship.description}
              </p>
            </div>

            <div className="details-section">
              <h2>Eligibility</h2>
              <p>
                {selectedInternship.eligibility}
              </p>
            </div>

            <div className="details-section">
              <h2>Required Skills</h2>

              <div className="skills-row">
                {selectedInternship.skills.map(
                  (skill) => (
                    <span className="skill" key={skill}>
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="details-section">
              <h2>Your Skill Match</h2>

              <div className="match-columns">
                <div className="match-positive">
                  <h3>✅ Matching Skills</h3>

                  {selectedInternship.matchedSkills.map(
                    (skill) => (
                      <p key={skill}>✓ {skill}</p>
                    )
                  )}
                </div>

                <div className="match-gap">
                  <h3>⚠ Skill Gap</h3>

                  <p>
                    {selectedInternship.gap}
                  </p>
                </div>
              </div>
            </div>

            <div className="ai-reason">
              <h2>🧠 Why AI Recommended This</h2>

              <p>
                This internship received a{" "}
                <strong>
                  {selectedInternship.match}% compatibility
                </strong>{" "}
                score because your skills, projects,
                education and career interests align with
                the requirements of this opportunity.
              </p>
            </div>

            <button
              className="primary-btn apply-button"
              onClick={applyNow}
            >
              Apply Now →
            </button>
          </div>
        </section>
      )}

      {/* =========================
          APPLICATION
      ========================= */}

      {page === "application" && selectedInternship && (
        <section className="app-section">
          {!applicationSubmitted ? (
            <>
              <div className="section-heading">
                <span>STEP 4 OF 4</span>

                <h2>Application</h2>

                <p>
                  Review your details before submitting your
                  internship application.
                </p>
              </div>

              <div className="application-card">
                <div className="application-role">
                  <span>Internship</span>

                  <h2>
                    {selectedInternship.role}
                  </h2>

                  <p>
                    {selectedInternship.company}
                  </p>
                </div>

                <div className="student-info">
                  <h3>Student Information</h3>

                  <div className="info-row">
                    <span>Name</span>
                    <strong>Student Name</strong>
                  </div>

                  <div className="info-row">
                    <span>Email</span>
                    <strong>
                      student@example.com
                    </strong>
                  </div>

                  <div className="info-row">
                    <span>Location</span>
                    <strong>
                      {profile.location ||
                        "Not specified"}
                    </strong>
                  </div>

                  <div className="info-row">
                    <span>Resume / Profile</span>
                    <strong>
                      ✓ Profile available
                    </strong>
                  </div>
                </div>

                <div className="application-notice">
                  Please verify your information before
                  submitting the application.
                </div>

                <button
                  className="primary-btn full-button"
                  onClick={submitApplication}
                >
                  Submit Application
                </button>
              </div>
            </>
          ) : (
            <div className="success-card">
              <div className="success-icon">
                ✓
              </div>

              <h2>
                Application Submitted Successfully
              </h2>

              <p>
                Your application for{" "}
                <strong>
                  {selectedInternship.role}
                </strong>{" "}
                at{" "}
                <strong>
                  {selectedInternship.company}
                </strong>{" "}
                has been submitted.
              </p>

              <button
                className="primary-btn"
                onClick={() => setPage("dashboard")}
              >
                View More Recommendations
              </button>
            </div>
          )}
        </section>
      )}

      {/* =========================
          HOW IT WORKS
      ========================= */}

      {page === "how" && (
        <section className="app-section">
          <div className="section-heading">
            <span>HOW IT WORKS</span>

            <h2>
              From Profile to Internship
            </h2>

            <p>
              A simple process designed to help students
              discover relevant opportunities.
            </p>
          </div>

          <div className="steps">
            <div className="step">
              <div>01</div>
              <h3>Upload Profile</h3>
              <p>
                Provide your LinkedIn profile and GitHub
                information.
              </p>
            </div>

            <div className="step">
              <div>02</div>
              <h3>AI Analysis</h3>
              <p>
                Your skills, education and projects are
                analysed.
              </p>
            </div>

            <div className="step">
              <div>03</div>
              <h3>Confirm Profile</h3>
              <p>
                Review and confirm the information identified
                from your profile.
              </p>
            </div>

            <div className="step">
              <div>04</div>
              <h3>Get Recommendations</h3>
              <p>
                Receive ranked internships based on
                compatibility.
              </p>
            </div>

            <div className="step">
              <div>05</div>
              <h3>Apply</h3>
              <p>
                Review the opportunity and submit your
                application.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* =========================
          UPDATES
      ========================= */}

      {page === "updates" && (
        <section className="app-section">
          <div className="section-heading">
            <span>STAY INFORMED</span>

            <h2>Latest Updates</h2>
          </div>

          <div className="update-list">
            <div className="update">
              <span>
                🔔 New internship opportunities added.
              </span>
              <strong>View →</strong>
            </div>

            <div className="update">
              <span>
                🔔 Registration process updated.
              </span>
              <strong>View →</strong>
            </div>

            <div className="update">
              <span>
                🔔 New partner organisations joined.
              </span>
              <strong>View →</strong>
            </div>

            <div className="update">
              <span>
                🔔 Internship categories expanded.
              </span>
              <strong>View →</strong>
            </div>
          </div>
        </section>
      )}

      {/* =========================
          FOOTER
      ========================= */}

      <footer>
        <div className="footer-logo">
          🇮🇳 <strong>PM Internship Scheme</strong>
        </div>

        <p>
          Empowering India's youth through meaningful
          opportunities.
        </p>

        <div className="footer-links">
          Privacy Policy | Accessibility | Contact Us |
          Sitemap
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