import React, { useState, useRef } from "react";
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

const STEPS = ["Welcome", "Profile", "Language", "Path", "Upload", "Review", "Match", "Apply"];

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [regForm, setRegForm] = useState({ username: "", email: "", password: "" });
  const [details, setDetails] = useState({ name: "", email: "", phone: "", city: "", qualification: "", language: "" });
  const [resumeFile, setResumeFile] = useState(null);
  const [linkedinFile, setLinkedinFile] = useState(null);
  const [githubUrl, setGithubUrl] = useState("");

  const stepMap = { landing: 0, register: 0, details: 1, language: 2, roleSelect: 3, jobSeeker: 4, recruiter: 4 };
  const currentStep = stepMap[screen] || 0;

  const validateNext = (nextScreen) => {
    if (screen === "details") {
      const { name, email, phone, city, qualification } = details;
      if (!name || !email || !phone || !city || !qualification) return alert("field required");
    }
    if (screen === "language" && !details.language) return alert("field required");
    setScreen(nextScreen);
  };

  const handleFile = (e, setter) => {
    if (e.target.files[0]?.type === "application/pdf") setter(e.target.files[0]);
    else alert("Please upload a PDF file.");
  };

  return (
    <div className="app">
      <div className="gov-banner">भारत सरकार | Government of India</div>
      
      <header className="main-header">
        <div className="container header-content">
          <h1 onClick={() => setScreen("landing")} style={{cursor:'pointer'}}>PM Internship Portal</h1>
          <nav className="nav-progress">
            {STEPS.map((s, i) => (
              <span key={s} className={`step-node ${i < currentStep ? "done" : ""} ${i === currentStep ? "active" : ""}`}>
                {i < currentStep ? "✓" : i + 1}{s}
              </span>
            ))}
          </nav>
        </div>
      </header>

      <div className="shell">
        {screen !== "landing" && (
          <button className="back-btn-top" onClick={() => {
            if (screen === "register") setScreen("landing");
            else if (screen === "details") setScreen("register");
            else if (screen === "language") setScreen("details");
            else if (screen === "roleSelect") setScreen("language");
            else setScreen("roleSelect");
          }}>← Back</button>
        )}

        {screen === "landing" && (
          <div className="hero fade-in">
            <div className="hero-grid">
              <div className="hero-text">
                <span className="eyebrow">National Initiative for Youth</span>
                <h1>Your career makes it real.</h1>
                <p>Register to connect with top Indian companies and build your future.</p>
                <div className="btn-row">
                  <button className="btn btn-primary btn-lg" onClick={() => setScreen("register")}>Student Register</button>
                </div>
              </div>
              <div className="pm-img-wrap">
                <img src="https://www.pmindia.gov.in/wp-content/uploads/2022/12/m_p_copy.jpg" alt="PM Modi" />
              </div>
            </div>
          </div>
        )}

        {screen === "register" && (
          <div className="card card-centered fade-in">
            <h2>Create Account</h2>
            <div className="v-form">
              <div className="field"><label>Username <span className="req">*</span></label><input type="text" onChange={e => setRegForm({...regForm, username: e.target.value})} /></div>
              <div className="field"><label>Email <span className="req">*</span></label><input type="email" onChange={e => setRegForm({...regForm, email: e.target.value})} /></div>
              <div className="field"><label>Password <span className="req">*</span></label><input type="password" onChange={e => setRegForm({...regForm, password: e.target.value})} /></div>
              <div className="btn-bottom-left"><button className="btn btn-primary" onClick={() => setScreen("details")}>Register</button></div>
            </div>
          </div>
        )}

        {screen === "details" && (
          <div className="card fade-in">
            <h2>Basic Details</h2>
            <div className="v-form">
              <div className="field"><label>Full Name <span className="req">*</span></label><input type="text" placeholder="As per documents" value={details.name} onChange={e => setDetails({...details, name: e.target.value})} /></div>
              <div className="field"><label>Email <span className="req">*</span></label><input type="email" value={details.email} onChange={e => setDetails({...details, email: e.target.value})} /></div>
              <div className="field"><label>Phone Number <span className="req">*</span></label><input type="tel" maxLength="10" placeholder="10-digit number" value={details.phone} onChange={e => setDetails({...details, phone: e.target.value})} /></div>
              <div className="field">
                <label>City <span className="req">*</span></label>
                <select value={details.city} onChange={e => setDetails({...details, city: e.target.value})}>
                  <option value="">-- Select City --</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Qualification <span className="req">*</span></label>
                <select value={details.qualification} onChange={e => setDetails({...details, qualification: e.target.value})}>
                  <option value="">-- Select Year/Status --</option>
                  {QUALIFICATIONS.map(q => <option key={q} value={q}>{q}</option>)}
                </select>
              </div>
              <div className="btn-bottom-left"><button className="btn btn-primary" onClick={() => validateNext("language")}>Next</button></div>
            </div>
          </div>
        )}

        {screen === "language" && (
          <div className="card fade-in">
            <h2>Language</h2>
            <div className="v-form">
              <div className="field">
                <label>Select Language <span className="req">*</span></label>
                <select value={details.language} onChange={e => setDetails({...details, language: e.target.value})}>
                  <option value="">-- Select --</option>
                  {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="btn-bottom-left"><button className="btn btn-primary" onClick={() => validateNext("roleSelect")}>Next</button></div>
            </div>
          </div>
        )}

        {screen === "roleSelect" && (
          <div className="fade-in">
            <h2>Select Goal</h2>
            <div className="path-grid">
              <div className="path-card" onClick={() => setScreen("jobSeeker")}><h3>👩‍💼 Job Seeker</h3><p>“Discover opportunities that match your skills.”</p></div>
              <div className="path-card" onClick={() => window.open("https://swayam.gov.in/", "_blank")}><h3>📚 Learner</h3><p>“Build skills today. Unlock opportunities tomorrow.”</p></div>
              <div className="path-card" onClick={() => setScreen("recruiter")}><h3>🏢 Recruiter</h3><p>“Find skilled talent for your next opportunity.”</p></div>
            </div>
          </div>
        )}

        {screen === "jobSeeker" && (
          <div className="card fade-in">
            <h2>Job Seeker Documents</h2>
            <div className="v-form">
              <div className="field"><label>Resume (PDF) <span className="req">*</span></label><input type="file" accept=".pdf" onChange={e => handleFile(e, setResumeFile)} /></div>
              <div className="field"><label>LinkedIn (PDF) <span className="req">*</span></label><input type="file" accept=".pdf" onChange={e => handleFile(e, setLinkedinFile)} /></div>
              <div className="field"><label>GitHub URL</label><input type="text" placeholder="https://github.com/..." onChange={e => setGithubUrl(e.target.value)} /></div>
              <div className="btn-bottom-left"><button className="btn btn-accent" onClick={() => alert("Application Submitted!")}>Confirm Application</button></div>
            </div>
          </div>
        )}

        {screen === "recruiter" && (
          <div className="card fade-in recruiter-split">
            <div className="rec-info">
              <h2>Recruiter Requirements</h2>
              <ul className="rec-list">
                <li><strong>Company Name:</strong> Required & Verified</li>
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
                  <div key={i} className="logo-box"><img src={c.logo} alt={c.name} /><span>{c.name}</span></div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}