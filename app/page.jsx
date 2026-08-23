'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function SetuDashboard() {
  const [role, setRole] = useState('student');
  const [activeTab, setActiveTab] = useState('profile');

  // Student State
  const [studentId, setStudentId] = useState(null);
  const [name, setName] = useState('');
  const [education, setEducation] = useState('');
  const [rawText, setRawText] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [studentSkills, setStudentSkills] = useState([]);
  const [allSkills, setAllSkills] = useState([]);

  // Matches & Gap Analysis State
  const [internships, setInternships] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [missingSkills, setMissingSkills] = useState([]);
  const [learningResources, setLearningResources] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);

  // Recruiter State
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [jobLocation, setJobLocation] = useState('');
  const [selectedReqSkills, setSelectedReqSkills] = useState([]);
  const [applicationsList, setApplicationsList] = useState([]);

  // UI Status
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchMasterSkills();
    fetchInternships();
  }, []);

  useEffect(() => {
    if (studentId) {
      fetchStudentSkills(studentId);
      fetchApplications(studentId);
    }
  }, [studentId]);

  const fetchMasterSkills = async () => {
    try {
      const { data } = await supabase.from('skills').select('*').order('name');
      if (data) setAllSkills(data);
    } catch (e) {
      console.log('Error fetching skills:', e);
    }
  };

  const fetchStudentSkills = async (sId) => {
    try {
      const { data } = await supabase
        .from('student_skills')
        .select('skill_id, skills(id, name)')
        .eq('student_id', sId);
      if (data) {
        const skills = data.map((item) => item.skills).flat().filter(Boolean);
        setStudentSkills(skills);
      }
    } catch (e) {
      console.log('Error fetching student skills:', e);
    }
  };

  const fetchInternships = async () => {
    try {
      const { data } = await supabase
        .from('internships')
        .select('*')
        .order('created_at', { ascending: false });
      if (data) setInternships(data);
    } catch (e) {
      console.log('Error fetching internships:', e);
    }
  };

  const fetchApplications = async (sId) => {
    try {
      const { data } = await supabase
        .from('applications')
        .select('internship_id')
        .eq('student_id', sId);
      if (data) setAppliedJobs(data.map((app) => app.internship_id));
    } catch (e) {
      console.log('Error fetching applications:', e);
    }
  };

  const fetchRecruiterApplications = async () => {
    try {
      const { data } = await supabase
        .from('applications')
        .select('id, status, applied_at, students(name, education), internships(title, company)');
      if (data) setApplicationsList(data);
    } catch (e) {
      console.log('Error fetching recruiter applications:', e);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    const dummyEmbedding = Array.from({ length: 384 }, () => Math.random() * 2 - 1);

    const { data, error } = await supabase
      .from('students')
      .insert([{ name, education, linkedin_raw_text: rawText, github_url: githubUrl, embedding: dummyEmbedding }])
      .select()
      .single();

    if (error) {
      setMessage('Error saving profile: ' + error.message);
    } else if (data) {
      setStudentId(data.id);
      setMessage('Profile saved successfully! Select your skills below.');
      setActiveTab('profile');
    }
    setLoading(false);
  };

  const handleAddSkill = async (skillId) => {
    if (!studentId) return alert('Save profile first!');
    const { error } = await supabase
      .from('student_skills')
      .insert([{ student_id: studentId, skill_id: skillId }]);
    if (!error) fetchStudentSkills(studentId);
  };

  const handleRemoveSkill = async (skillId) => {
    if (!studentId) return;
    const { error } = await supabase
      .from('student_skills')
      .delete()
      .eq('student_id', studentId)
      .eq('skill_id', skillId);
    if (!error) fetchStudentSkills(studentId);
  };

  const handleAnalyzeGap = async (job) => {
    setSelectedJob(job);
    if (!studentId) return alert('Please build a student profile first!');

    const { data: missingData } = await supabase.rpc('get_missing_skills', {
      p_student_id: studentId,
      p_internship_id: job.id,
    });

    if (missingData) {
      setMissingSkills(missingData);
      const skillIds = missingData.map((m) => m.skill_id);
      if (skillIds.length > 0) {
        const { data: resData } = await supabase
          .from('learning_resources')
          .select('*, skills(name)')
          .in('skill_id', skillIds);
        setLearningResources(resData || []);
      } else {
        setLearningResources([]);
      }
    }
  };

  const handleApply = async (internshipId) => {
    if (!studentId) return alert('Save profile first!');
    const { error } = await supabase
      .from('applications')
      .insert([{ student_id: studentId, internship_id: internshipId, status: 'applied' }]);

    if (!error) {
      setAppliedJobs([...appliedJobs, internshipId]);
      setMessage('Application submitted successfully!');
    }
  };

  const handleWithdraw = async (internshipId) => {
    if (!studentId) return;
    const { error } = await supabase
      .from('applications')
      .delete()
      .eq('student_id', studentId)
      .eq('internship_id', internshipId);

    if (!error) {
      setAppliedJobs(appliedJobs.filter((id) => id !== internshipId));
      setMessage('Application withdrawn.');
    }
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setLoading(true);
    const dummyEmbedding = Array.from({ length: 384 }, () => Math.random() * 2 - 1);

    const { data: job, error } = await supabase
      .from('internships')
      .insert([{ title: jobTitle, company, description: jobDesc, location: jobLocation, embedding: dummyEmbedding }])
      .select()
      .single();

    if (job && selectedReqSkills.length > 0) {
      const skillInserts = selectedReqSkills.map((sId) => ({
        internship_id: job.id,
        skill_id: sId,
      }));
      await supabase.from('internship_skills').insert(skillInserts);
    }

    if (!error) {
      setMessage('Internship posted successfully!');
      setJobTitle('');
      setCompany('');
      setJobDesc('');
      setJobLocation('');
      setSelectedReqSkills([]);
      fetchInternships();
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-sky-500 flex items-center justify-center font-bold text-slate-900 text-xl">
            S
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">SETU</h1>
            <p className="text-xs text-sky-400 font-medium">PM Internship AI Gateway</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800 p-1.5 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={() => setRole('student')}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${role === 'student' ? 'bg-sky-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Candidate Portal
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('recruiter');
              fetchRecruiterApplications();
            }}
            className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition ${role === 'recruiter' ? 'bg-teal-400 text-slate-950 shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Recruiter Portal
          </button>
        </div>
      </header>

      {message && (
        <div className="max-w-7xl mx-auto px-6 pt-4">
          <div className="bg-slate-800 border-l-4 border-sky-400 text-sky-200 px-4 py-3 rounded-r-lg flex justify-between items-center text-sm">
            <span>{message}</span>
            <button type="button" onClick={() => setMessage('')} className="text-slate-400 hover:text-white">✕</button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 py-8">
        {role === 'student' ? (
          <div>
            <div className="flex border-b border-slate-800 mb-8 gap-8">
              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === 'profile' ? 'border-sky-400 text-sky-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
              >
                1. Profile & Skills
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('matches')}
                className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === 'matches' ? 'border-sky-400 text-sky-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
              >
                2. AI Internship Matches
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('tracker')}
                className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === 'tracker' ? 'border-sky-400 text-sky-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
              >
                3. My Applications ({appliedJobs.length})
              </button>
            </div>

            {activeTab === 'profile' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <form onSubmit={handleSaveProfile} className="lg:col-span-2 bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
                  <h2 className="text-lg font-bold text-sky-400">Personal & Academic Details</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-400 font-medium">Full Name</label>
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm focus:border-sky-400 outline-none text-white"
                        placeholder="Ramesh Kumar"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 font-medium">Education</label>
                      <input
                        required
                        value={education}
                        onChange={(e) => setEducation(e.target.value)}
                        className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm focus:border-sky-400 outline-none text-white"
                        placeholder="B.Tech Computer Science"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 font-medium">GitHub / Portfolio URL</label>
                    <input
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm focus:border-sky-400 outline-none text-white"
                      placeholder="https://github.com/username"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 font-medium">Bio / Resume Text</label>
                    <textarea
                      rows={4}
                      value={rawText}
                      onChange={(e) => setRawText(e.target.value)}
                      className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm focus:border-sky-400 outline-none text-white"
                      placeholder="Paste resume text or key domain projects..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-3 rounded-xl transition"
                  >
                    {loading ? 'Saving Profile...' : 'Save Candidate Profile'}
                  </button>
                </form>

                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-teal-400 mb-2">Verified Skill Matrix</h2>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {studentSkills.map((sk) => (
                        <span key={sk.id} className="bg-slate-900 border border-teal-500/30 text-teal-300 text-xs px-3 py-1.5 rounded-lg flex items-center gap-2">
                          {sk.name}
                          <button type="button" onClick={() => handleRemoveSkill(sk.id)} className="hover:text-rose-400 font-bold">×</button>
                        </span>
                      ))}
                      {studentSkills.length === 0 && <p className="text-xs text-slate-500 italic">No skills added yet.</p>}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-slate-400 mb-2">Add Master Skills</h3>
                    <div className="max-h-48 overflow-y-auto space-y-1 pr-1">
                      {allSkills.map((sk) => (
                        <button
                          type="button"
                          key={sk.id}
                          onClick={() => handleAddSkill(sk.id)}
                          className="w-full text-left text-xs bg-slate-900/60 hover:bg-slate-900 p-2 rounded border border-slate-700/40 text-slate-300 flex justify-between"
                        >
                          <span>+ {sk.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'matches' && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  <h2 className="text-lg font-bold text-slate-200">Matched PM Opportunities</h2>
                  {internships.map((job) => {
                    const isApplied = appliedJobs.includes(job.id);
                    return (
                      <div key={job.id} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-base font-bold text-white">{job.title}</h3>
                            <p className="text-xs text-sky-400 font-medium">{job.company} • {job.location}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleAnalyzeGap(job)}
                            className="bg-slate-900 text-xs text-amber-400 border border-amber-500/40 px-3 py-1.5 rounded-lg font-semibold"
                          >
                            Analyze Skill Gap
                          </button>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{job.description}</p>
                        <div className="flex justify-end pt-2">
                          {isApplied ? (
                            <button type="button" disabled className="bg-teal-500/20 text-teal-300 border border-teal-500/40 text-xs px-4 py-2 rounded-xl font-bold cursor-default">
                              Applied ✅
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleApply(job.id)}
                              className="bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs px-5 py-2 rounded-xl font-bold transition"
                            >
                              1-Click Apply Now
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 h-fit space-y-6 sticky top-24">
                  <h2 className="text-base font-bold text-amber-400">AI Skill Gap & Upskilling</h2>
                  {selectedJob ? (
                    <div>
                      <p className="text-xs text-slate-400 mb-3">Targeting: <strong className="text-white">{selectedJob.title}</strong></p>
                      <div className="mb-6">
                        <h3 className="text-xs font-semibold text-rose-400 mb-2">Missing Required Skills:</h3>
                        <div className="flex flex-wrap gap-2">
                          {missingSkills.map((m) => (
                            <span key={m.skill_id} className="bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs px-2.5 py-1 rounded">
                              ⚠️ {m.skill_name}
                            </span>
                          ))}
                          {missingSkills.length === 0 && <span className="text-xs text-teal-400 font-bold">No gap! You have all required skills.</span>}
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold text-teal-400 mb-2">Recommended SWAYAM / NPTEL Courses:</h3>
                        <div className="space-y-2">
                          {learningResources.map((res) => (
                            <div key={res.id} className="bg-slate-900 p-3 rounded-xl border border-slate-700 text-xs space-y-2">
                              <p className="font-semibold text-slate-200">{res.title}</p>
                              <p className="text-slate-400">{res.provider}</p>
                              <a href={res.url} target="_blank" rel="noreferrer" className="text-sky-400 underline block">Course Link</a>
                            </div>
                          ))}
                          {learningResources.length === 0 && missingSkills.length > 0 && (
                            <p className="text-xs text-slate-500">No linked digital courses found.</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">Select "Analyze Skill Gap" on any job card to view custom SWAYAM recommendations.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'tracker' && (
              <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
                <h2 className="text-lg font-bold text-sky-400">Active Job Tracker</h2>
                <div className="divide-y divide-slate-700">
                  {internships.filter((job) => appliedJobs.includes(job.id)).map((job) => (
                    <div key={job.id} className="py-4 flex justify-between items-center">
                      <div>
                        <h3 className="text-sm font-bold text-white">{job.title}</h3>
                        <p className="text-xs text-slate-400">{job.company} • Status: <span className="text-teal-400 font-semibold">Under Review</span></p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleWithdraw(job.id)}
                        className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs px-3 py-1.5 rounded-lg font-semibold"
                      >
                        Withdraw
                      </button>
                    </div>
                  ))}
                  {appliedJobs.length === 0 && <p className="text-xs text-slate-500 py-4">No active job applications found.</p>}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <form onSubmit={handlePostJob} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
              <h2 className="text-lg font-bold text-teal-400">Post New PM Internship Listing</h2>
              <div>
                <label className="text-xs text-slate-400 font-medium">Internship Title</label>
                <input
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-white outline-none"
                  placeholder="AI Systems Engineering Intern"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 font-medium">Company Name</label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-white outline-none"
                    placeholder="TCS / Infosys"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 font-medium">Location</label>
                  <input
                    required
                    value={jobLocation}
                    onChange={(e) => setJobLocation(e.target.value)}
                    className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-white outline-none"
                    placeholder="Bangalore / Remote"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium">Job Description</label>
                <textarea
                  rows={3}
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  className="w-full mt-1 bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-white outline-none"
                  placeholder="Key responsibilities..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal-400 hover:bg-teal-300 text-slate-950 font-bold py-3 rounded-xl transition"
              >
                {loading ? 'Publishing...' : 'Publish Internship Listing'}
              </button>
            </form>

            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
              <h2 className="text-lg font-bold text-sky-400">Incoming Applicant Queue</h2>
              <div className="divide-y divide-slate-700 max-h-[500px] overflow-y-auto pr-1">
                {applicationsList.map((app) => (
                  <div key={app.id} className="py-3 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-bold text-white">{app.students?.name || 'Candidate'}</p>
                      <p className="text-xs text-slate-400">{app.students?.education} • <span className="text-sky-400">{app.internships?.title}</span></p>
                    </div>
                    <span className="bg-slate-900 text-teal-400 border border-teal-500/30 text-xs px-2.5 py-1 rounded font-semibold uppercase">{app.status}</span>
                  </div>
                ))}
                {applicationsList.length === 0 && <p className="text-xs text-slate-500 py-4">No candidates have applied yet.</p>}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}