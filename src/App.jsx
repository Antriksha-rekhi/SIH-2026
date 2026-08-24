import React, { useState } from "react";
import "./App.css";

const CITIES = ["New Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Lucknow"];
const LANGUAGES = ["English", "Hindi", "Bengali", "Marathi", "Telugu", "Tamil", "Gujarati", "Urdu", "Kannada", "Malayalam"];
const QUALIFICATIONS = [
  "1st Year College Student", "2nd Year College Student", "3rd Year College Student", "4th Year College Student",
  "Graduate", "Post-Graduate", "Diploma Holder"
];

const PARTNER_COMPANIES = [
  { name: "Tata Motors", logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg" },
  { name: "Reliance", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/9/99/Reliance_Industries_Logo.svg/512px-Reliance_Industries_Logo.svg.png" },
  { name: "Infosys", logo: "https://upload.wikimedia.org/wikipedia/commons/9/95/Infosys_logo.svg" },
  { name: "HDFC Bank", logo: "https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg" },
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
];

const STEPS = ["Welcome", "Profile", "Language", "Path", "Upload", "AI Review", "Match", "Apply"];

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [regForm, setRegForm] = useState({ username: "", email: "", password: "" });
  const [details, setDetails] = useState({ name: "", email: "", phone: "", city: "", qualification: "", language: "" });
  const [resumeFile, setResumeFile] = useState(null);
  const [linkedinFile, setLinkedinFile] = useState(null);
  const [githubUrl, setGithubUrl] = useState("");

  // AI-generated editable profile state
  const [aiForm, setAiForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    qualification: "",
    skills: "",
    summary: "",
    experience: "",
    linkedinUrl: "",
    githubUrl: "",
  });

  const stepMap = {
    landing: 0, register: 0, details: 1, language: 2,
    roleSelect: 3, jobSeeker: 4, recruiter: 4, aiReview: 5
  };
  const currentStep = stepMap[screen] || 0;

  const validateNext = (nextScreen) => {
    if (screen === "details") {
      const { name, email, phone, city, qualification } = details;
      if (!name || !email || !phone || !city || !qualification) return alert("Please fill all required fields.");
    }
    if (screen === "language" && !details.language) return alert("Please select a language.");
    setScreen(nextScreen);
  };

  const handleFile = (e, setter) => {
    if (e.target.files[0]?.type === "application/pdf") setter(e.target.files[0]);
    else alert("Please upload a PDF file.");
  };

  // Called when user clicks "Generate AI Profile" on the jobSeeker screen
  const handleGenerateAiProfile = () => {
    if (!resumeFile) return alert("Please upload your Resume PDF.");
    if (!linkedinFile) return alert("Please upload your LinkedIn PDF.");

    // Simulate AI extracting data from uploaded resume + LinkedIn + GitHub
    setAiForm({
      fullName: details.name || "Priya Sharma",
      email: details.email || "priya.sharma@email.com",
      phone: details.phone || "9876543210",
      city: details.city || "Bangalore",
      qualification: details.qualification || "Graduate",
      skills: "JavaScript, React, Node.js, Python, Machine Learning, SQL",
      summary:
        "Motivated and detail-oriented graduate with hands-on experience in full-stack web development and data analysis. Passionate about building user-centric applications and eager to contribute to impactful internship projects.",
      experience:
        "Intern at XYZ Tech Solutions (6 months) – Developed RESTful APIs and integrated front-end components using React and Node.js.",
      linkedinUrl: "https://linkedin.com/in/" + (details.name || "priya-sharma").toLowerCase().replace(/\s+/g, "-"),
      githubUrl: githubUrl || "https://github.com/priya-sharma",
    });

    setScreen("aiReview");
  };

  const handleBack = () => {
    if (screen === "register") setScreen("landing");
    else if (screen === "details") setScreen("register");
    else if (screen === "language") setScreen("details");
    else if (screen === "roleSelect") setScreen("language");
    else if (screen === "jobSeeker" || screen === "recruiter") setScreen("roleSelect");
    else if (screen === "aiReview") setScreen("jobSeeker");
  };

  return (
    <div className="app">
      <div className="gov-banner">भारत सरकार | Government of India</div>

      <header className="main-header">
        <div className="container header-content">
          <h1 onClick={() => setScreen("landing")} style={{ cursor: "pointer" }}>
            PM Internship Portal
          </h1>
          <nav className="nav-progress">
            {STEPS.map((s, i) => (
              <span key={s} className={`step-node ${i < currentStep ? "done" : ""} ${i === currentStep ? "active" : ""}`}>
                {i < currentStep ? "✓" : i + 1} {s}
              </span>
            ))}
          </nav>
        </div>
      </header>

      <div className="shell">
        {screen !== "landing" && (
          <button className="back-btn-top" onClick={handleBack}>
            ← Back
          </button>
        )}

        {/* ── LANDING ── */}
        {screen === "landing" && (
          <div className="hero fade-in">
            <div className="hero-grid">
              <div className="hero-text">
                <span className="eyebrow">National Initiative for Youth</span>
                <h1>Your career makes it real.</h1>
                <p>Register to connect with top Indian companies and build your future.</p>
                <div className="btn-row">
                  <button className="btn btn-primary btn-lg" onClick={() => setScreen("register")}>
                    Student Register
                  </button>
                </div>
              </div>
              <div className="pm-img-wrap">
                <img src="https://www.pmindia.gov.in/wp-content/uploads/2022/12/m_p_copy.jpg" alt="PM Modi" />
              </div>
            </div>
          </div>
        )}

        {/* ── REGISTER ── */}
        {screen === "register" && (
          <div className="card card-centered fade-in">
            <h2>Create Account</h2>
            <div className="v-form">
              <div className="field">
                <label>Username <span className="req">*</span></label>
                <input type="text" onChange={(e) => setRegForm({ ...regForm, username: e.target.value })} />
              </div>
              <div className="field">
                <label>Email <span className="req">*</span></label>
                <input type="email" onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} />
              </div>
              <div className="field">
                <label>Password <span className="req">*</span></label>
                <input type="password" onChange={(e) => setRegForm({ ...regForm, password: e.target.value })} />
              </div>
              <div className="btn-bottom-left">
                <button className="btn btn-primary" onClick={() => setScreen("details")}>
                  Register
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── DETAILS ── */}
        {screen === "details" && (
          <div className="card fade-in">
            <h2>Basic Details</h2>
            <div className="v-form">
              <div className="field">
                <label>Full Name <span className="req">*</span></label>
                <input type="text" placeholder="As per documents" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} />
              </div>
              <div className="field">
                <label>Email <span className="req">*</span></label>
                <input type="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} />
              </div>
              <div className="field">
                <label>Phone Number <span className="req">*</span></label>
                <input type="tel" maxLength="10" placeholder="10-digit number" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} />
              </div>
              <div className="field">
                <label>City <span className="req">*</span></label>
                <select value={details.city} onChange={(e) => setDetails({ ...details, city: e.target.value })}>
                  <option value="">-- Select City --</option>
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Qualification <span className="req">*</span></label>
                <select value={details.qualification} onChange={(e) => setDetails({ ...details, qualification: e.target.value })}>
                  <option value="">-- Select Year/Status --</option>
                  {QUALIFICATIONS.map((q) => <option key={q} value={q}>{q}</option>)}
                </select>
              </div>
              <div className="btn-bottom-left">
                <button className="btn btn-primary" onClick={() => validateNext("language")}>Next</button>
              </div>
            </div>
          </div>
        )}

        {/* ── LANGUAGE ── */}
        {screen === "language" && (
          <div className="card fade-in">
            <h2>Language Preference</h2>
            <div className="v-form">
              <div className="field">
                <label>Select Language <span className="req">*</span></label>
                <select value={details.language} onChange={(e) => setDetails({ ...details, language: e.target.value })}>
                  <option value="">-- Select --</option>
                  {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="btn-bottom-left">
                <button className="btn btn-primary" onClick={() => validateNext("roleSelect")}>Next</button>
              </div>
            </div>
          </div>
        )}

        {/* ── ROLE SELECT ── */}
        {screen === "roleSelect" && (
          <div className="fade-in">
            <h2>Select Your Goal</h2>
            <div className="path-grid">
              <div className="path-card" onClick={() => setScreen("jobSeeker")}>
                <h3>👩‍💼 Job Seeker</h3>
                <p>"Discover opportunities that match your skills."</p>
              </div>
              <div className="path-card" onClick={() => window.open("https://swayam.gov.in/", "_blank")}>
                <h3>📚 Learner</h3>
                <p>"Build skills today. Unlock opportunities tomorrow."</p>
              </div>
              <div className="path-card" onClick={() => setScreen("recruiter")}>
                <h3>🏢 Recruiter</h3>
                <p>"Find skilled talent for your next opportunity."</p>
              </div>
            </div>
          </div>
        )}

        {/* ── JOB SEEKER – Upload Documents ── */}
        {screen === "jobSeeker" && (
          <div className="card fade-in">
            <h2>Job Seeker – Upload Documents</h2>
            <p className="ai-hint">🤖 Our AI will analyse your documents and auto-fill your profile. You can review and edit everything before submitting.</p>
            <div className="v-form">
              <div className="field">
                <label>Resume (PDF) <span className="req">*</span></label>
                <input type="file" accept=".pdf" onChange={(e) => handleFile(e, setResumeFile)} />
                {resumeFile && <span className="file-ok">✅ {resumeFile.name}</span>}
              </div>
              <div className="field">
                <label>LinkedIn Export (PDF) <span className="req">*</span></label>
                <input type="file" accept=".pdf" onChange={(e) => handleFile(e, setLinkedinFile)} />
                {linkedinFile && <span className="file-ok">✅ {linkedinFile.name}</span>}
              </div>
              <div className="field">
                <label>GitHub URL <span className="optional">(optional)</span></label>
                <input type="text" placeholder="https://github.com/your-username" value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} />
              </div>
              <div className="btn-bottom-left">
                <button className="btn btn-accent" onClick={handleGenerateAiProfile}>
                  🤖 Generate AI Profile →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── AI REVIEW – Edit AI-Generated Profile ── */}
        {screen === "aiReview" && (
          <div className="card fade-in">
            <div className="ai-review-header">
              <span className="ai-badge">🤖 AI Generated</span>
              <h2>Review &amp; Edit Your Profile</h2>
              <p className="ai-subtext">
                Our AI has extracted the following information from your uploaded documents.
                Please review carefully and make any corrections before final submission.
              </p>
            </div>

            <div className="v-form">
              <div className="form-row-2">
                <div className="field">
                  <label>Full Name <span className="req">*</span></label>
                  <input type="text" value={aiForm.fullName} onChange={(e) => setAiForm({ ...aiForm, fullName: e.target.value })} />
                </div>
                <div className="field">
                  <label>Email <span className="req">*</span></label>
                  <input type="email" value={aiForm.email} onChange={(e) => setAiForm({ ...aiForm, email: e.target.value })} />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label>Phone</label>
                  <input type="tel" value={aiForm.phone} onChange={(e) => setAiForm({ ...aiForm, phone: e.target.value })} />
                </div>
                <div className="field">
                  <label>City</label>
                  <input type="text" value={aiForm.city} onChange={(e) => setAiForm({ ...aiForm, city: e.target.value })} />
                </div>
              </div>

              <div className="field">
                <label>Qualification</label>
                <input type="text" value={aiForm.qualification} onChange={(e) => setAiForm({ ...aiForm, qualification: e.target.value })} />
              </div>

              <div className="field">
                <label>Skills <span className="hint">(comma-separated)</span></label>
                <input type="text" value={aiForm.skills} placeholder="e.g. Python, React, SQL" onChange={(e) => setAiForm({ ...aiForm, skills: e.target.value })} />
              </div>

              <div className="field">
                <label>Professional Summary</label>
                <textarea rows={4} value={aiForm.summary} onChange={(e) => setAiForm({ ...aiForm, summary: e.target.value })} />
              </div>

              <div className="field">
                <label>Experience / Internships</label>
                <textarea rows={3} value={aiForm.experience} onChange={(e) => setAiForm({ ...aiForm, experience: e.target.value })} />
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label>LinkedIn URL</label>
                  <input type="text" value={aiForm.linkedinUrl} onChange={(e) => setAiForm({ ...aiForm, linkedinUrl: e.target.value })} />
                </div>
                <div className="field">
                  <label>GitHub URL</label>
                  <input type="text" value={aiForm.githubUrl} onChange={(e) => setAiForm({ ...aiForm, githubUrl: e.target.value })} />
                </div>
              </div>

              <div className="btn-row-spaced">
                <button className="btn btn-outline" onClick={() => setScreen("jobSeeker")}>
                  ← Re-upload Documents
                </button>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => alert("✅ Profile confirmed! We will now match you with the best internship opportunities.")}
                >
                  ✅ Confirm &amp; Find Matches
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── RECRUITER ── */}
        {screen === "recruiter" && (
          <div className="card fade-in recruiter-split">
            <div className="rec-info">
              <h2>Recruiter Requirements</h2>
              <ul className="rec-list">
                <li><strong>Company Name:</strong> Required &amp; Verified</li>
                <li><strong>Industry:</strong> IT, Finance, Manufacturing, etc.</li>
                <li><strong>Role:</strong> Clearly defined description</li>
                <li><strong>Location:</strong> Physical internship address</li>
                <li><strong>Openings:</strong> Number of slots available</li>
                <li><strong>Duration:</strong> 3–12 months</li>
                <li><strong>Stipend:</strong> Disclosure of payment</li>
                <li><strong>Eligibility:</strong> Education/Skills required</li>
                <li><strong>Mentorship:</strong> Capacity to provide guidance</li>
                <li><strong>Safety:</strong> No misleading listings</li>
              </ul>
            </div>
            <div className="rec-logos">
              <h3>Participating Companies</h3>
              <div className="logo-grid">
                {PARTNER_COMPANIES.map((c, i) => (
                  <div key={i} className="logo-box">
                    <img src={c.logo} alt={c.name} />
                    <span>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}