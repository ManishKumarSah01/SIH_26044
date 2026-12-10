import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  User,
  CheckCircle2,
  ShieldCheck,
  Award,
  BookOpen,
  Users,
  ArrowRight,
  Search,
  Plus,
  Building2,
  Sparkles,
  ExternalLink,
  Github,
  Clock,
  Briefcase,
  FileText,
  Filter,
  CheckSquare,
  TrendingUp,
} from 'lucide-react';

export default function FacultyDashboard() {
  const location = useLocation();
  const currentPath = location.pathname;

  // Active Sub-page Tab State based on URL
  const isOverview = currentPath === '/dashboard';
  const isStudents = currentPath === '/dashboard/students-monitoring';
  const isVerifications = currentPath === '/dashboard/verifications';
  const isCollaboration = currentPath === '/dashboard/collaboration';

  // Shared Faculty State
  const [search, setSearch] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [verifiedProjects, setVerifiedProjects] = useState([]);
  const [verifySuccess, setVerifySuccess] = useState('');
  const [selectedStudentDrawer, setSelectedStudentDrawer] = useState(null);

  // Verification Modal State
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [activeVerificationTarget, setActiveVerificationTarget] = useState(null);
  const [facultyNotes, setFacultyNotes] = useState('');

  // Collaboration State
  const [assignedTeams, setAssignedTeams] = useState([]);

  const students = [
    {
      id: 'st_01',
      name: 'Manish',
      email: 'manish@student.edu',
      branch: 'Computer Science & Engineering',
      year: '3rd Year',
      cgpa: 8.9,
      readinessScore: 68,
      readinessTier: 'Job Ready',
      pendingProjects: [
        {
          title: 'SkillBridge Micro-SaaS Platform',
          repoUrl: 'https://github.com/manish/skillbridge-ai',
          liveUrl: 'https://skillbridge-demo.vercel.app',
          techStack: ['React.js', 'Node.js', 'Express', 'MongoDB'],
          submittedAt: '2 days ago',
        },
        {
          title: 'Real-time Video Processing Service',
          repoUrl: 'https://github.com/manish/video-processor',
          liveUrl: 'https://video-proc.vercel.app',
          techStack: ['Python', 'OpenCV', 'WebSockets'],
          submittedAt: '5 days ago',
        },
      ],
      skills: ['React.js', 'Git', 'JavaScript', 'Node.js', 'REST API'],
    },
    {
      id: 'st_02',
      name: 'Naman',
      email: 'naman@student.edu',
      branch: 'Information Technology',
      year: '3rd Year',
      cgpa: 8.6,
      readinessScore: 62,
      readinessTier: 'Job Ready',
      pendingProjects: [
        {
          title: 'Distributed Key-Value Database',
          repoUrl: 'https://github.com/naman/distributed-kv',
          liveUrl: 'https://kv-store.vercel.app',
          techStack: ['Go', 'Raft Consensus', 'Docker'],
          submittedAt: '1 day ago',
        },
      ],
      skills: ['Node.js', 'Python', 'MongoDB', 'Go', 'Docker'],
    },
    {
      id: 'st_03',
      name: 'Pintu',
      email: 'pintu@student.edu',
      branch: 'Electronics Engineering',
      year: '4th Year',
      cgpa: 8.1,
      readinessScore: 78,
      readinessTier: 'Highly Ready',
      pendingProjects: [
        {
          title: 'IoT Smart Energy Monitoring System',
          repoUrl: 'https://github.com/pintu/iot-energy-monitor',
          liveUrl: 'https://smart-energy-iot.vercel.app',
          techStack: ['C++', 'MQTT', 'ESP32', 'React.js'],
          submittedAt: '3 days ago',
        },
      ],
      skills: ['C++', 'Python', 'Embedded C', 'React.js'],
    },
    {
      id: 'st_04',
      name: 'Neeraj',
      email: 'neeraj@student.edu',
      branch: 'Computer Science & Engineering',
      year: '3rd Year',
      cgpa: 8.4,
      readinessScore: 65,
      readinessTier: 'Job Ready',
      pendingProjects: [
        {
          title: 'Cloud CI/CD Deployment Pipeline',
          repoUrl: 'https://github.com/neeraj/cloud-devops-pipeline',
          liveUrl: 'https://cloud-pipeline-demo.vercel.app',
          techStack: ['React.js', 'Node.js', 'Docker', 'GitHub Actions'],
          submittedAt: '4 days ago',
        },
      ],
      skills: ['JavaScript', 'React.js', 'Git', 'Node.js', 'Docker'],
    },
  ];

  const totalPendingCount = students.reduce((sum, st) => sum + st.pendingProjects.length, 0) - verifiedProjects.length;

  const handleOpenVerifyModal = (student, project) => {
    setActiveVerificationTarget({ student, project });
    setFacultyNotes(`Student ${student.name} demonstrated outstanding technical proficiency in ${project.title}. Verified capstone execution.`);
    setShowVerifyModal(true);
  };

  const handleConfirmVerification = () => {
    if (activeVerificationTarget) {
      const key = `${activeVerificationTarget.student.id}_${activeVerificationTarget.project.title}`;
      setVerifiedProjects([...verifiedProjects, key]);
      setVerifySuccess(`Granted Faculty-Verified Badge for "${activeVerificationTarget.project.title}"! Student readiness score increased.`);
      setTimeout(() => setVerifySuccess(''), 4000);
    }
    setShowVerifyModal(false);
  };

  const handleAssignTeam = (challengeTitle) => {
    setAssignedTeams([...assignedTeams, challengeTitle]);
    setVerifySuccess(`Assigned SIRTE student team (Manish, Naman, Pintu, Neeraj) to "${challengeTitle}"!`);
    setTimeout(() => setVerifySuccess(''), 4000);
  };

  const filteredStudents = students.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.branch.toLowerCase().includes(search.toLowerCase());
    const matchesBranch = selectedBranch ? s.branch === selectedBranch : true;
    return matchesSearch && matchesBranch;
  });

  return (
    <div className="space-y-6">
      {/* Faculty Top Navigation Header */}
      <div className="glass-panel p-6 rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-indigo-950/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold uppercase tracking-wider mb-1">
            <User className="w-3.5 h-3.5 text-emerald-400" />
            <span>Faculty Academic Verification Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {isOverview && 'Faculty Overview & Academic Oversight'}
            {isStudents && 'Department Student Readiness Directory'}
            {isVerifications && 'Capstone Project & Skill Verification Queue'}
            {isCollaboration && 'Industry-Academia Collaboration Hub'}
          </h1>
          <p className="text-slate-300 text-sm">
            {isOverview && 'High-level department metrics, pending project verifications, and student readiness stats.'}
            {isStudents && 'Monitor department students, inspect technical skill profiles, and review academic performance.'}
            {isVerifications && 'Review submitted student capstones, verify code repositories, and grant Faculty-Verified Badges.'}
            {isCollaboration && 'Bridge academia and industry by assigning student teams to live corporate challenges.'}
          </p>
        </div>

        {/* Tab Pills Bar */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 z-10">
          <Link
            to="/dashboard"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isOverview ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Overview
          </Link>
          <Link
            to="/dashboard/students-monitoring"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isStudents ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Students ({students.length})
          </Link>
          <Link
            to="/dashboard/verifications"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isVerifications ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Verifications Queue ({totalPendingCount})
          </Link>
          <Link
            to="/dashboard/collaboration"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isCollaboration ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Industry Hub
          </Link>
        </div>
      </div>

      {verifySuccess && (
        <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl text-emerald-400 text-sm font-semibold flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" />
          <span>{verifySuccess}</span>
        </div>
      )}

      {/* SUB-PAGE 1: OVERVIEW TAB */}
      {isOverview && (
        <div className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>TOTAL STUDENTS</span>
                <Users className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-3xl font-black text-white mt-1">142</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>PENDING VERIFICATIONS</span>
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-3xl font-black text-amber-400 mt-1">{totalPendingCount}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>VERIFIED BADGES ISSUED</span>
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
              </div>
              <p className="text-3xl font-black text-indigo-400 mt-1">{verifiedProjects.length + 12}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-slate-400 font-mono text-xs">
                <span>AVG READINESS SCORE</span>
                <TrendingUp className="w-4 h-4 text-purple-400" />
              </div>
              <p className="text-3xl font-black text-purple-400 mt-1">71.4%</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Quick Pending Verifications Widget */}
            <div className="md:col-span-2 glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <CheckSquare className="w-5 h-5 text-emerald-400" /> Pending Capstone Submissions Requiring Faculty Endorsement
                </h3>
                <Link to="/dashboard/verifications" className="text-xs text-emerald-400 font-semibold hover:underline">
                  View All →
                </Link>
              </div>

              <div className="space-y-3">
                {students.map((st) =>
                  st.pendingProjects.map((p) => {
                    const isVerified = verifiedProjects.includes(`${st.id}_${p.title}`);
                    if (isVerified) return null;
                    return (
                      <div key={p.title} className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase">{st.name} ({st.branch})</span>
                          <h4 className="font-bold text-white text-sm mt-0.5">{p.title}</h4>
                          <div className="flex gap-2 mt-1">
                            {p.techStack.map((t) => (
                              <span key={t} className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button
                          onClick={() => handleOpenVerifyModal(st, p)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition-all shadow-md shadow-emerald-600/20"
                        >
                          Review & Verify
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Quick Action Navigation Card */}
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" /> Faculty Management Portal
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Empower students by reviewing capstone projects, endorsing technical skill credentials, and matching them with industry hackathons.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800">
                <Link
                  to="/dashboard/students-monitoring"
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-2.5 rounded-xl text-xs flex items-center justify-between px-4 transition-all"
                >
                  <span>Department Directory</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </Link>

                <Link
                  to="/dashboard/verifications"
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-2.5 rounded-xl text-xs flex items-center justify-between px-4 transition-all"
                >
                  <span>Verification Queue</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </Link>

                <Link
                  to="/dashboard/collaboration"
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-2.5 rounded-xl text-xs flex items-center justify-between px-4 transition-all"
                >
                  <span>Industry Collaboration</span>
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 2: DEPARTMENT STUDENTS TAB */}
      {isStudents && (
        <div className="space-y-6">
          {/* Search & Filter Controls */}
          <div className="glass-card p-4 rounded-2xl flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student by name or branch..."
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            >
              <option value="">All Departments</option>
              <option value="Computer Science & Engineering">Computer Science & Engineering</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics Engineering">Electronics Engineering</option>
            </select>
          </div>

          {/* Student Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              {filteredStudents.map((st) => (
                <div
                  key={st.id}
                  onClick={() => setSelectedStudentDrawer(st)}
                  className={`glass-panel p-6 rounded-3xl border cursor-pointer transition-all space-y-4 ${
                    selectedStudentDrawer?.id === st.id
                      ? 'border-emerald-500 bg-emerald-950/20 shadow-lg shadow-emerald-600/15'
                      : 'border-slate-800 hover:border-slate-700 bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-xl text-white">{st.name}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {st.branch} • {st.year} • CGPA <strong className="text-slate-200">{st.cgpa}</strong>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-mono uppercase">Readiness</span>
                      <p className="text-2xl font-black text-emerald-400">{st.readinessScore}%</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                    {st.skills.map((s) => (
                      <span key={s} className="bg-slate-800 text-slate-300 text-xs px-2.5 py-0.5 rounded-md font-mono border border-slate-700">
                        ✓ {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Student Drawer Detail View */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 h-fit sticky top-20">
              {selectedStudentDrawer ? (
                <div className="space-y-4">
                  <div className="border-b border-slate-800 pb-3">
                    <span className="text-[10px] text-emerald-400 font-mono uppercase font-bold">Student Profile</span>
                    <h3 className="text-xl font-extrabold text-white mt-1">{selectedStudentDrawer.name}</h3>
                    <p className="text-xs text-slate-400">{selectedStudentDrawer.email}</p>
                    <p className="text-xs text-slate-300 mt-1">{selectedStudentDrawer.branch}</p>
                  </div>

                  <div className="p-3 bg-slate-900/80 rounded-xl border border-emerald-500/20 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300">Readiness Tier:</span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                      {selectedStudentDrawer.readinessTier} ({selectedStudentDrawer.readinessScore}%)
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 font-mono mb-2 uppercase">Capstone Projects:</h4>
                    {selectedStudentDrawer.pendingProjects.map((p) => (
                      <div key={p.title} className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800 mb-2">
                        <p className="text-xs font-bold text-white">{p.title}</p>
                        <a href={p.repoUrl} target="_blank" rel="noreferrer" className="text-[10px] text-indigo-400 hover:underline flex items-center gap-1 mt-1">
                          <Github className="w-3 h-3" /> View GitHub Repo
                        </a>
                      </div>
                    ))}
                  </div>

                  <Link
                    to={`/student/${selectedStudentDrawer.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-demo'}`}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View Live Digital Portfolio</span>
                  </Link>
                </div>
              ) : (
                <div className="text-center text-slate-500 py-12">Select a student on the left to view detailed profile.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 3: VERIFICATIONS QUEUE TAB */}
      {isVerifications && (
        <div className="space-y-6">
          <div className="glass-card p-4 rounded-2xl flex items-center justify-between bg-emerald-950/20 border border-emerald-500/30">
            <span className="text-xs text-emerald-300 font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Review student capstone projects to issue official Faculty-Verified credentials on their skill tree.
            </span>
            <span className="text-xs font-mono font-bold text-emerald-400">Queue: {totalPendingCount} pending</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {students.map((st) =>
              st.pendingProjects.map((p) => {
                const isVerified = verifiedProjects.includes(`${st.id}_${p.title}`);
                return (
                  <div key={p.title} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 hover:border-emerald-500/40 transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">{st.name} ({st.branch})</span>
                          <h3 className="font-extrabold text-white text-lg mt-0.5">{p.title}</h3>
                        </div>
                        {isVerified ? (
                          <span className="text-[10px] text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="text-[10px] text-amber-400 font-mono bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                            Pending Review
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2 text-xs">
                        <a href={p.repoUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline flex items-center gap-1 font-mono">
                          <Github className="w-3.5 h-3.5" /> Code Repository
                        </a>
                        <span className="text-slate-600">•</span>
                        <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-purple-400 hover:underline flex items-center gap-1 font-mono">
                          <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                        </a>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {p.techStack.map((t) => (
                          <span key={t} className="text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800 px-2.5 py-0.5 rounded-md">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {!isVerified && (
                      <button
                        onClick={() => handleOpenVerifyModal(st, p)}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-3 rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Grant Faculty-Verified Credential Badge</span>
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* SUB-PAGE 4: INDUSTRY COLLABORATION TAB */}
      {isCollaboration && (
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/40 via-slate-900 to-purple-950/40 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indigo-400" /> Active Industry Partner Challenges & Hackathons
            </h3>
            <p className="text-xs text-slate-300">Assign top department students to corporate problems to earn direct recruiter referral opportunities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: 'NexGen Cloud Distributed Storage Hackathon',
                company: 'NexGen Cloud Solutions',
                prize: '₹2,50,000 Prize Pool',
                deadline: '14 Days Left',
                description: 'Build a fault-tolerant distributed key-value store using Raft consensus and Node.js.',
              },
              {
                title: 'Aether AI Real-Time Vision Pipeline Challenge',
                company: 'Aether AI Labs',
                prize: '₹1,80,000 Prize Pool',
                deadline: '20 Days Left',
                description: 'Craft high-performance WebGL & React visualization dashboards for machine learning model telemetry.',
              },
            ].map((c) => {
              const isAssigned = assignedTeams.includes(c.title);
              return (
                <div key={c.title} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">{c.company}</span>
                    <h3 className="font-extrabold text-white text-lg">{c.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{c.description}</p>
                    <div className="flex gap-4 text-xs font-mono text-slate-400 pt-2">
                      <span className="text-emerald-400 font-bold">{c.prize}</span>
                      <span>•</span>
                      <span>{c.deadline}</span>
                    </div>
                  </div>

                  {isAssigned ? (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-bold text-center">
                      ✓ Student Team Assigned (Manish, Naman, Pintu, Neeraj)
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAssignTeam(c.title)}
                      className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Assign Department Student Team</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VERIFICATION MODAL */}
      {showVerifyModal && activeVerificationTarget && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel p-6 rounded-3xl max-w-lg w-full space-y-4 border border-emerald-500/30">
            <h3 className="font-extrabold text-xl text-white">Grant Faculty-Verified Badge</h3>
            <p className="text-xs text-slate-300">
              Endorsing <strong>{activeVerificationTarget.project.title}</strong> by <strong>{activeVerificationTarget.student.name}</strong>.
            </p>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Faculty Endorsement Notes</label>
              <textarea
                rows={4}
                value={facultyNotes}
                onChange={(e) => setFacultyNotes(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowVerifyModal(false)}
                className="text-xs text-slate-400 hover:text-white px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmVerification}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30"
              >
                Confirm Verification & Grant Badge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
