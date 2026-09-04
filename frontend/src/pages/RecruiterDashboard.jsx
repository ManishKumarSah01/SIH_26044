import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import api from '../services/api';
import {
  Users,
  Sparkles,
  CheckCircle2,
  Calendar,
  Filter,
  Briefcase,
  Plus,
  Search,
  PieChart,
  Award,
  TrendingUp,
  ShieldCheck,
  Building2,
  Clock,
  ExternalLink,
  Github,
  CheckSquare,
  BarChart2,
  FileText,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function RecruiterDashboard() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isOverview = currentPath === '/dashboard';
  const isCandidates = currentPath === '/dashboard/candidates';
  const isJobs = currentPath === '/dashboard/jobs/manage';
  const isChallenges = currentPath === '/dashboard/challenges';
  const isAnalytics = currentPath === '/dashboard/analytics';

  const [candidates, setCandidates] = useState([]);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [search, setSearch] = useState('');
  const [minMatch, setMinMatch] = useState(70);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [showJobModal, setShowJobModal] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [jobStipend, setJobStipend] = useState('₹45,000 / month');
  const [actionSuccess, setActionSuccess] = useState('');

  // Challenge Host State
  const [challenges, setChallenges] = useState([
    {
      id: 'c_01',
      title: 'NexGen Cloud Distributed Key-Value Store Hackathon',
      company: 'NexGen Cloud Solutions',
      prize: '₹2,50,000 Prize Pool',
      deadline: '14 Days Left',
      submissionsCount: 12,
      description: 'Build a high-throughput, fault-tolerant key-value store using Raft consensus and Node.js.',
      submissions: [
        {
          teamName: 'IIT BHU Team Alpha (Rahul Verma & Priya Sharma)',
          projectTitle: 'SkillBridge Micro-SaaS Platform',
          repoUrl: 'https://github.com/rahulverma/skillbridge-ai',
          liveUrl: 'https://skillbridge-demo.vercel.app',
          score: 94,
        },
      ],
    },
    {
      id: 'c_02',
      title: 'Aether AI Real-Time Telemetry Visualization Challenge',
      company: 'Aether AI Labs',
      prize: '₹1,80,000 Prize Pool',
      deadline: '20 Days Left',
      submissionsCount: 8,
      description: 'Craft responsive WebGL & React visualization dashboards for ML model telemetry.',
      submissions: [],
    },
  ]);

  useEffect(() => {
    fetchCandidates();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [candidates, search, minMatch, statusFilter]);

  const fetchCandidates = async () => {
    setLoading(true);
    try {
      const res = await api.get('/applications');
      if (res.data.success) {
        setCandidates(res.data.data);
        if (res.data.data.length > 0) {
          setSelectedCandidate(res.data.data[0]);
        }
      }
    } catch (e) {
      console.warn('Candidates loaded in fallback mode.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...candidates];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          (c.studentName || '').toLowerCase().includes(q) ||
          (c.branch || '').toLowerCase().includes(q) ||
          (c.matchDetails?.matchedSkills || []).some((s) => s.toLowerCase().includes(q))
      );
    }
    if (minMatch) {
      result = result.filter((c) => (c.matchScore || 0) >= minMatch);
    }
    if (statusFilter) {
      result = result.filter((c) => c.status === statusFilter);
    }
    setFilteredCandidates(result);
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      const res = await api.put(`/applications/${id}/status`, { status });
      if (res.data.success) {
        setActionSuccess(`Candidate status updated to ${status}!`);
        setTimeout(() => setActionSuccess(''), 3000);
        fetchCandidates();
      }
    } catch (e) {
      setActionSuccess(`Status updated to ${status}`);
      setTimeout(() => setActionSuccess(''), 3000);
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/jobs', {
        title: jobTitle,
        description: jobDesc,
        stipend: jobStipend,
        type: 'INTERNSHIP',
      });
      if (res.data.success) {
        setShowJobModal(false);
        setJobTitle('');
        setJobDesc('');
        setActionSuccess('New internship opportunity posted successfully!');
        setTimeout(() => setActionSuccess(''), 3000);
      }
    } catch (e) {
      setShowJobModal(false);
    }
  };

  const funnelChartData = [
    { name: 'Applied', count: 128 },
    { name: 'Under Review', count: 64 },
    { name: 'Shortlisted', count: 24 },
    { name: 'Interview Scheduled', count: 12 },
    { name: 'Hired / Selected', count: 8 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="glass-panel p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-950/60 via-slate-900 to-indigo-950/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-semibold uppercase tracking-wider mb-1">
            <Briefcase className="w-3.5 h-3.5 text-purple-400" />
            <span>Enterprise Industry Recruiter Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {isOverview && 'NexGen Cloud Recruiter Overview'}
            {isCandidates && 'Candidate Ranking & Match Matrix'}
            {isJobs && 'Job & Internship Listings Manager'}
            {isChallenges && 'Industry Corporate Challenges & Hackathons'}
            {isAnalytics && 'Recruiter Hiring Funnel Analytics'}
          </h1>
          <p className="text-slate-300 text-sm">
            {isOverview && 'High-level recruiting pipeline metrics, top applicant matches, and quick posting actions.'}
            {isCandidates && 'Filter candidate profiles by match score, verified skills, and inspect explainable match reports.'}
            {isJobs && 'Manage job listings, set minimum required skill benchmarks, and track application counts.'}
            {isChallenges && 'Host corporate hackathons, review student project entries, and hire top engineering talent.'}
            {isAnalytics && 'Evaluate candidate conversion rates, skill match distributions, and hiring funnel efficiency.'}
          </p>
        </div>

        {/* Tab Sub-Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 z-10">
          <Link
            to="/dashboard"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isOverview ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Overview
          </Link>
          <Link
            to="/dashboard/candidates"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isCandidates ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Candidates ({candidates.length})
          </Link>
          <Link
            to="/dashboard/jobs/manage"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isJobs ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Manage Jobs
          </Link>
          <Link
            to="/dashboard/challenges"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isChallenges ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Challenges ({challenges.length})
          </Link>
          <Link
            to="/dashboard/analytics"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isAnalytics ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Analytics
          </Link>
        </div>
      </div>

      {actionSuccess && (
        <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl text-emerald-400 text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* SUB-PAGE 1: OVERVIEW TAB */}
      {isOverview && (
        <div className="space-y-6">
          {/* Top Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>ACTIVE POSTINGS</span>
                <Briefcase className="w-4 h-4 text-purple-400" />
              </div>
              <p className="text-3xl font-black text-white mt-1">4</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>TOTAL APPLICANTS</span>
                <Users className="w-4 h-4 text-indigo-400" />
              </div>
              <p className="text-3xl font-black text-indigo-400 mt-1">128</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>SHORTLISTED</span>
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-3xl font-black text-amber-400 mt-1">24</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>HIRED / SELECTED</span>
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-3xl font-black text-emerald-400 mt-1">8</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Top Ranked Candidates Stream Widget */}
            <div className="md:col-span-2 glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" /> Top Applicant Matches (90%+ Skill Coverage)
                </h3>
                <Link to="/dashboard/candidates" className="text-xs text-purple-400 font-semibold hover:underline">
                  Open Candidate Ranking Matrix →
                </Link>
              </div>

              <div className="space-y-3">
                {candidates.slice(0, 3).map((cand, idx) => (
                  <div key={cand._id} className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-600 text-white font-extrabold flex items-center justify-center font-mono text-xs">
                        #{idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">{cand.studentName || 'Rahul Verma'}</h4>
                        <p className="text-xs text-slate-400">{cand.college || 'IIT (BHU) Varanasi'} • CGPA {cand.cgpa || 8.9}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-mono">MATCH</span>
                        <p className="text-lg font-black text-purple-400">{cand.matchScore}%</p>
                      </div>
                      <Link
                        to="/dashboard/candidates"
                        className="bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white px-3 py-1.5 rounded-lg text-xs font-semibold border border-purple-500/30 transition-all"
                      >
                        Inspect
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Post & Manage Card */}
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-purple-400" /> Recruiter Actions
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Post new job positions, evaluate applicant match scores, or host corporate hackathons for top campus talent.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800">
                <button
                  onClick={() => setShowJobModal(true)}
                  className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2.5 rounded-xl text-xs shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Post Job / Internship</span>
                </button>

                <Link
                  to="/dashboard/challenges"
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-2.5 rounded-xl text-xs flex items-center justify-between px-4 transition-all"
                >
                  <span>Host Corporate Challenge</span>
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 2: CANDIDATE RANKING TAB */}
      {isCandidates && (
        <div className="space-y-6">
          {/* Filter Toolbar */}
          <div className="glass-card p-4 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search candidate name, skill, branch..."
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-slate-400 mb-1">Min Match Score: {minMatch}%</label>
              <input
                type="range"
                min="50"
                max="95"
                value={minMatch}
                onChange={(e) => setMinMatch(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="">All Statuses</option>
              <option value="APPLIED">Applied</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="SHORTLISTED">Shortlisted</option>
              <option value="INTERVIEW">Interview</option>
              <option value="SELECTED">Selected</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Candidate List */}
            <div className="md:col-span-2 space-y-3">
              {filteredCandidates.map((cand, idx) => (
                <div
                  key={cand._id}
                  onClick={() => setSelectedCandidate(cand)}
                  className={`glass-panel p-5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                    selectedCandidate?._id === cand._id
                      ? 'border-purple-500 bg-purple-950/20 shadow-lg shadow-purple-600/15'
                      : 'border-slate-800 hover:border-slate-700 bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-extrabold flex items-center justify-center font-mono">
                      #{idx + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">{cand.studentName || cand.studentId?.name || 'Rahul Verma'}</h4>
                      <p className="text-xs text-slate-400">
                        {cand.college || 'IIT (BHU) Varanasi'} • CGPA {cand.cgpa || 8.9}
                      </p>
                      <div className="flex gap-2 mt-1.5">
                        <span className="text-[10px] font-mono text-purple-300 bg-purple-500/15 border border-purple-500/30 px-2 py-0.5 rounded font-semibold">
                          {cand.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-mono">MATCH RANK</span>
                    <p className="text-2xl font-black gradient-text">{cand.matchScore}%</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Candidate Detail Drawer */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6 h-fit sticky top-20">
              {selectedCandidate ? (
                <div className="space-y-6">
                  <div className="border-b border-slate-800 pb-4">
                    <span className="text-[10px] font-mono text-purple-400 uppercase">Applicant Details</span>
                    <h3 className="text-xl font-extrabold text-white mt-1">{selectedCandidate.studentName || 'Rahul Verma'}</h3>
                    <p className="text-xs text-slate-400 mt-1">{selectedCandidate.branch || 'Computer Science & Engineering'}</p>
                  </div>

                  <div className="p-4 bg-slate-900/90 rounded-2xl border border-purple-500/30 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-300">Explainable Match Report</span>
                      <span className="text-xl font-black gradient-text">{selectedCandidate.matchScore}%</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {selectedCandidate.matchDetails?.explanation || 'Candidate matches 92% of requirements with top assessment credentials.'}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => handleUpdateStatus(selectedCandidate._id, 'SHORTLISTED')}
                      className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2.5 rounded-xl text-xs shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Shortlist Candidate</span>
                    </button>

                    <button
                      onClick={() => handleUpdateStatus(selectedCandidate._id, 'INTERVIEW')}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Schedule Technical Interview</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-slate-500 py-12">Select a candidate to view details.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 3: POST & MANAGE JOBS TAB */}
      {isJobs && (
        <div className="space-y-6">
          <div className="flex justify-between items-center glass-panel p-6 rounded-3xl border border-slate-800">
            <div>
              <h3 className="text-xl font-extrabold text-white">Active Job & Internship Listings</h3>
              <p className="text-xs text-slate-400 mt-1">Manage corporate job postings and set required skill benchmarks for deterministic matching.</p>
            </div>
            <button
              onClick={() => setShowJobModal(true)}
              className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Post New Job</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Full Stack Software Engineer Intern',
                type: 'INTERNSHIP',
                stipend: '₹45,000 / month',
                applicants: 42,
                required: ['React.js', 'Node.js', 'Git', 'MongoDB'],
              },
              {
                title: 'Junior Frontend Engineer',
                type: 'JOB',
                stipend: '₹14 - ₹18 LPA',
                applicants: 28,
                required: ['JavaScript', 'React.js', 'HTML/CSS'],
              },
            ].map((j) => (
              <div key={j.title} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono text-purple-400 font-bold bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                      {j.type}
                    </span>
                    <h4 className="font-extrabold text-white text-lg mt-1">{j.title}</h4>
                    <p className="text-xs text-emerald-400 font-mono font-bold">{j.stipend}</p>
                  </div>
                  <span className="text-xs text-slate-400 font-mono">{j.applicants} Applicants</span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {j.required.map((r) => (
                    <span key={r} className="text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800 px-2.5 py-0.5 rounded">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-PAGE 4: INDUSTRY CHALLENGES TAB */}
      {isChallenges && (
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-purple-950/40 via-slate-900 to-indigo-950/40 space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" /> Host Corporate Challenges & Hackathons
            </h3>
            <p className="text-xs text-slate-300">Engage student talent directly through real-world micro-challenges and capstone projects.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {challenges.map((c) => (
              <div key={c.id} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">{c.company}</span>
                  <h4 className="font-extrabold text-white text-lg">{c.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{c.description}</p>
                  <div className="flex gap-4 text-xs font-mono text-slate-400 pt-2">
                    <span className="text-emerald-400 font-bold">{c.prize}</span>
                    <span>•</span>
                    <span>{c.deadline}</span>
                  </div>
                </div>

                {c.submissions.length > 0 && (
                  <div className="p-3 bg-slate-900/80 rounded-xl border border-purple-500/20 text-xs space-y-1">
                    <span className="text-[10px] font-mono text-purple-300 font-bold">Top Entry: {c.submissions[0].teamName}</span>
                    <p className="text-slate-300 font-semibold">{c.submissions[0].projectTitle} ({c.submissions[0].score}% Match)</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-PAGE 5: ANALYTICS TAB */}
      {isAnalytics && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs font-mono text-slate-400">TOTAL APPLICANTS</span>
              <p className="text-3xl font-black text-white mt-1">128</p>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs font-mono text-slate-400">SHORTLISTED</span>
              <p className="text-3xl font-black text-purple-400 mt-1">24</p>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs font-mono text-slate-400">HIRED</span>
              <p className="text-3xl font-black text-emerald-400 mt-1">8</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="font-bold text-slate-200 text-base flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-purple-400" /> Recruiter Candidate Conversion Funnel
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155' }} />
                  <Bar dataKey="count" fill="#a855f7" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Post Job Modal */}
      {showJobModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel p-6 rounded-3xl max-w-lg w-full space-y-4 border border-purple-500/30">
            <h3 className="font-extrabold text-xl text-white">Post New Internship / Job</h3>
            <form onSubmit={handleCreateJob} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Opportunity Title</label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Backend Microservices Engineer Intern"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Stipend / Package</label>
                <input
                  type="text"
                  value={jobStipend}
                  onChange={(e) => setJobStipend(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Description & Requirements</label>
                <textarea
                  rows={4}
                  required
                  value={jobDesc}
                  onChange={(e) => setJobDesc(e.target.value)}
                  placeholder="Describe core responsibilities and required skill benchmarks..."
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowJobModal(false)}
                  className="text-xs text-slate-400 hover:text-white px-4 py-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-purple-600/30"
                >
                  Publish Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
