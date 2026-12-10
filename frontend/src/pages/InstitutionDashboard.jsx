import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import api from '../services/api';
import {
  Building2,
  PieChart,
  BarChart2,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Users,
  Award,
  BarChart3,
  ShieldCheck,
  Search,
  ArrowRight,
  User,
  Plus,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function InstitutionDashboard() {
  const location = useLocation();
  const currentPath = location.pathname;

  const isOverview = currentPath === '/dashboard';
  const isPlacement = currentPath === '/dashboard/placement-analytics';
  const isCurriculum = currentPath === '/dashboard/curriculum-gap';
  const isDemand = currentPath === '/dashboard/industry-demand';
  const isUsers = currentPath === '/dashboard/users-manage';

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [proposalGenerated, setProposalGenerated] = useState(false);
  const [userSearch, setUserSearch] = useState('');

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await api.get('/analytics/institution');
      if (res.data.success) {
        setData(res.data.data);
      }
    } catch (e) {
      console.warn('Institution analytics loaded in fallback mode.');
    } finally {
      setLoading(false);
    }
  };

  const chartData = [
    { name: 'Industry Ready', count: 280 },
    { name: 'Highly Ready', count: 450 },
    { name: 'Job Ready', count: 320 },
    { name: 'Developing', count: 140 },
    { name: 'Beginner', count: 50 },
  ];

  const deptData = [
    { department: 'Computer Science & Engg', placementRate: 94, avgPackage: '₹21.5 LPA' },
    { department: 'Information Technology', placementRate: 88, avgPackage: '₹18.2 LPA' },
    { department: 'Electronics Engineering', placementRate: 76, avgPackage: '₹14.8 LPA' },
    { department: 'Electrical Engineering', placementRate: 68, avgPackage: '₹12.0 LPA' },
  ];

  const userList = [
    { id: 1, name: 'Manish', role: 'STUDENT', email: 'manish@student.edu', dept: 'CSE (SIRTE)', status: 'ACTIVE' },
    { id: 2, name: 'Naman', role: 'STUDENT', email: 'naman@student.edu', dept: 'IT (SIRTE)', status: 'ACTIVE' },
    { id: 3, name: 'Pintu', role: 'STUDENT', email: 'pintu@student.edu', dept: 'ECE (SIRTE)', status: 'ACTIVE' },
    { id: 4, name: 'Neeraj', role: 'STUDENT', email: 'neeraj@student.edu', dept: 'CSE (SIRTE)', status: 'ACTIVE' },
    { id: 5, name: 'Dr. A. K. Sharma', role: 'FACULTY', email: 'faculty@demo.com', dept: 'CSE', status: 'VERIFIED' },
    { id: 6, name: 'Sarah Jenkins', role: 'INDUSTRY', email: 'recruiter@demo.com', dept: 'NexGen Cloud', status: 'PARTNER' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="glass-panel p-6 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-950/60 via-slate-900 to-indigo-950/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold uppercase tracking-wider mb-1">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Institutional Placement Analytics & Curriculum Engine</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {isOverview && (data?.institutionName || 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal')}
            {isPlacement && 'Institutional Placement Performance & Department Trends'}
            {isCurriculum && 'AI-Powered Curriculum Skill Gap Engine'}
            {isDemand && 'Q3 2026 Live Industry Skill Demand Index'}
            {isUsers && 'Institutional User Directory & Governance'}
          </h1>
          <p className="text-slate-300 text-sm">
            {isOverview && 'Master institutional placement overview, student readiness distribution, and quick action shortcuts.'}
            {isPlacement && 'Detailed department placement metrics, average salary packages, and career readiness distribution.'}
            {isCurriculum && 'Identify academic skill deficits and generate 1-click industry bootcamp proposals.'}
            {isDemand && 'Track live skill demand trends aggregated across corporate recruiter job postings.'}
            {isUsers && 'Manage institutional student accounts, faculty verification access, and industry mentor partners.'}
          </p>
        </div>

        {/* Tab Sub-Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800 z-10">
          <Link
            to="/dashboard"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isOverview ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Overview
          </Link>
          <Link
            to="/dashboard/placement-analytics"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isPlacement ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Placement Analytics
          </Link>
          <Link
            to="/dashboard/curriculum-gap"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isCurriculum ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Curriculum Gap
          </Link>
          <Link
            to="/dashboard/industry-demand"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isDemand ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Skill Demand
          </Link>
          <Link
            to="/dashboard/users-manage"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              isUsers ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            User Directory
          </Link>
        </div>
      </div>

      {/* SUB-PAGE 1: OVERVIEW TAB */}
      {isOverview && (
        <div className="space-y-6">
          {/* Top Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">TOTAL ENROLLED</span>
                <Users className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-3xl font-black text-white mt-1">{data?.totalStudentsCount || 1240}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">PLACEMENT RATE</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-3xl font-black text-emerald-400 mt-1">{data?.overallPlacementRate || 78.5}%</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">AVERAGE PACKAGE</span>
                <Award className="w-4 h-4 text-indigo-400" />
              </div>
              <p className="text-3xl font-black text-indigo-400 mt-1">₹{data?.averagePackageLPA || 16.4} LPA</p>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">CORPORATE PARTNERS</span>
                <Building2 className="w-4 h-4 text-purple-400" />
              </div>
              <p className="text-3xl font-black text-purple-400 mt-1">32</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Quick Readiness Chart Preview */}
            <div className="md:col-span-2 glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-amber-400" /> Institutional Career Readiness Overview
                </h3>
                <Link to="/dashboard/placement-analytics" className="text-xs text-amber-400 font-semibold hover:underline">
                  Full Analytics →
                </Link>
              </div>

              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#334155' }} />
                    <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quick Action Navigation */}
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" /> Curriculum & Placement Actions
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Bridge academic syllabus gaps with live industry requirements and generate formal bootcamp proposals.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-800">
                <Link
                  to="/dashboard/curriculum-gap"
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-2.5 rounded-xl text-xs shadow-md shadow-amber-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Curriculum Gap & Bootcamp Engine</span>
                </Link>

                <Link
                  to="/dashboard/industry-demand"
                  className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-2.5 rounded-xl text-xs flex items-center justify-between px-4 transition-all"
                >
                  <span>Industry Skill Demand Index</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 2: PLACEMENT ANALYTICS TAB */}
      {isPlacement && (
        <div className="space-y-6">
          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">TOTAL ENROLLED</span>
              <p className="text-3xl font-black text-white mt-1">1,240</p>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">PLACEMENT RATE</span>
              <p className="text-3xl font-black text-emerald-400 mt-1">78.5%</p>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">AVERAGE PACKAGE</span>
              <p className="text-3xl font-black text-indigo-400 mt-1">₹16.4 LPA</p>
            </div>
            <div className="glass-card p-5 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 font-mono">HIGHEST PACKAGE</span>
              <p className="text-3xl font-black text-purple-400 mt-1">₹48.0 LPA</p>
            </div>
          </div>

          {/* Department Breakdown Table */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="font-bold text-white text-base">Department-Wise Placement Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800">
                    <th className="pb-3 font-mono">DEPARTMENT</th>
                    <th className="pb-3 font-mono">PLACEMENT RATE</th>
                    <th className="pb-3 font-mono">AVG PACKAGE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {deptData.map((d) => (
                    <tr key={d.department} className="text-slate-200">
                      <td className="py-3 font-semibold text-white">{d.department}</td>
                      <td className="py-3 font-bold text-emerald-400">{d.placementRate}%</td>
                      <td className="py-3 font-mono text-indigo-400">{d.avgPackage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 3: CURRICULUM GAP TAB */}
      {isCurriculum && (
        <div className="space-y-6">
          <div className="flex justify-between items-center glass-panel p-6 rounded-3xl border border-amber-500/30">
            <div>
              <h3 className="text-xl font-extrabold text-white">AI-Powered Curriculum Gap Engine</h3>
              <p className="text-xs text-slate-300 mt-1">Detect skill deficits in current academic syllabus and generate 1-click industry bootcamps.</p>
            </div>

            <button
              onClick={() => setProposalGenerated(true)}
              className="bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-lg shadow-amber-600/30 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Bootcamp Proposal</span>
            </button>
          </div>

          {proposalGenerated && (
            <div className="p-4 bg-amber-500/15 border border-amber-500/30 rounded-2xl text-amber-300 text-xs leading-relaxed space-y-2">
              <div className="flex items-center justify-between font-bold text-sm text-white">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Proposed: 4-Week Industry-Oriented Cloud & Backend Bootcamp</span>
                <button onClick={() => setProposalGenerated(false)} className="text-slate-400 hover:text-white">✕</button>
              </div>
              <p>
                Targeting student deficits in <strong>AWS Cloud, Docker & Microservices, and System Design</strong>. Estimated to increase institutional student placement readiness by +18% for cloud-first roles.
              </p>
            </div>
          )}

          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <h4 className="font-bold text-white text-base">Identified Institutional Curriculum Deficits</h4>
            <div className="space-y-3">
              {[
                { name: 'AWS Cloud & Infrastructure', gapScore: 62, status: 'HIGH DEFICIT' },
                { name: 'Docker & Kubernetes Containerization', gapScore: 68, status: 'HIGH DEFICIT' },
                { name: 'System Design & Scalability', gapScore: 46, status: 'MODERATE DEFICIT' },
              ].map((d) => (
                <div key={d.name} className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <h5 className="font-bold text-white text-sm">{d.name}</h5>
                    <span className="text-[10px] text-slate-400 font-mono">Student Coverage Gap: {d.gapScore}%</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 px-3 py-1 rounded-full border border-rose-500/30">
                    {d.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 4: INDUSTRY DEMAND TAB */}
      {isDemand && (
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white">Live Industry Skill Demand Index (Q3 2026)</h3>
            <p className="text-xs text-slate-400">Real-time skill requirements aggregated across 150+ recruiter postings.</p>

            <div className="space-y-3 pt-2">
              {[
                { name: 'React.js & Modern Frontend', demand: 95 },
                { name: 'Node.js & Express REST APIs', demand: 92 },
                { name: 'AWS Cloud Services', demand: 90 },
                { name: 'Git & GitHub Version Control', demand: 88 },
                { name: 'MongoDB & NoSQL Databases', demand: 82 },
              ].map((s) => (
                <div key={s.name} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800 space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-white">
                    <span>{s.name}</span>
                    <span className="text-amber-400">{s.demand}% Demand</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-500 h-full rounded-full" style={{ width: `${s.demand}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-PAGE 5: USER DIRECTORY TAB */}
      {isUsers && (
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">Institutional User Directory & Roles</h3>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search user name or role..."
                  className="bg-slate-900 border border-slate-700/80 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              {userList.map((u) => (
                <div key={u.id} className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-white text-sm">{u.name}</h4>
                    <p className="text-xs text-slate-400">{u.email} • {u.dept}</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 px-3 py-1 rounded-full border border-amber-500/20">
                    {u.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
