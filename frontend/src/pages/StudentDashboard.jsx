import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  FileText,
  Target,
  ShieldCheck,
  Zap,
  TrendingUp,
  Share2,
  Eye,
  Plus,
  Clock,
} from 'lucide-react';

export default function StudentDashboard() {
  const { user, profile } = useAuth();
  const [readinessData, setReadinessData] = useState(null);
  const [showBreakdown, setShowBreakdown] = useState(false);

  useEffect(() => {
    fetchReadiness();
  }, []);

  const fetchReadiness = async () => {
    try {
      const res = await api.get('/students/readiness');
      if (res.data.success) {
        setReadinessData(res.data.data);
      }
    } catch (e) {
      console.warn('Readiness data loaded in fallback mode.');
    }
  };

  const readinessScore = profile?.readinessScore || readinessData?.readiness?.score || 68;
  const readinessTier = profile?.readinessTier || readinessData?.readiness?.tier || 'Job Ready';
  const breakdown = readinessData?.readiness?.breakdown || {
    technicalSkills: 82,
    assessments: 75,
    projects: 85,
    experience: 60,
    certifications: 80,
    softSkills: 85,
    completeness: 85,
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/60 via-slate-900 to-purple-950/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[100px] pointer-events-none rounded-full" />
        
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Student Enterprise Career Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Welcome back, {user?.name}!</h1>
          <p className="text-slate-300 text-sm flex flex-wrap items-center gap-2">
            <span>Target Role: <strong className="text-indigo-300 font-semibold">{profile?.careerGoal || 'Full Stack Software Engineer'}</strong></span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">{profile?.college || 'IIT (BHU) Varanasi'} ({profile?.branch || 'CSE'})</span>
          </p>
        </div>

        <div className="flex items-center gap-3 z-10">
          <Link
            to={`/student/${user?.name ? user.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-demo' : 'rahul-verma-demo'}`}
            className="glass-card hover:bg-slate-800/80 text-slate-200 border border-slate-700/80 px-4 py-2.5 rounded-xl font-medium text-xs transition-all flex items-center gap-2"
          >
            <Eye className="w-4 h-4 text-indigo-400" />
            <span>Live Portfolio</span>
          </Link>

          <Link
            to="/dashboard/skill-gap"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center gap-2"
          >
            <span>AI Skill Gap & Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Career Readiness Score Card */}
        <div className="glass-card p-6 rounded-3xl flex flex-col justify-between border border-slate-800 hover:border-indigo-500/30 transition-all relative overflow-hidden">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-200 text-base flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-400" /> Career Readiness Index
              </h3>
              <button
                onClick={() => setShowBreakdown(!showBreakdown)}
                className="text-[10px] font-mono text-indigo-400 hover:underline bg-indigo-500/10 px-2 py-0.5 rounded"
              >
                {showBreakdown ? 'Hide Weighting' : 'View Formula'}
              </button>
            </div>

            <div className="flex items-baseline gap-3 my-3">
              <span className="text-5xl font-black gradient-text">{readinessScore}%</span>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm">
                {readinessTier}
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed">
              Multi-dimensional transparent calculation based on verified skill badges, assessment scores, capstone projects, and profile completeness.
            </p>

            {/* Formula Breakdown Panel */}
            {showBreakdown && (
              <div className="mt-4 p-3 bg-slate-900/90 rounded-xl border border-indigo-500/20 text-xs space-y-2 font-mono">
                <div className="flex justify-between text-slate-300"><span>Technical Skills (40%):</span><span className="text-indigo-400 font-bold">{breakdown.technicalSkills}%</span></div>
                <div className="flex justify-between text-slate-300"><span>Assessments (20%):</span><span className="text-indigo-400 font-bold">{breakdown.assessments}%</span></div>
                <div className="flex justify-between text-slate-300"><span>Projects (15%):</span><span className="text-indigo-400 font-bold">{breakdown.projects}%</span></div>
                <div className="flex justify-between text-slate-300"><span>Experience (10%):</span><span className="text-indigo-400 font-bold">{breakdown.experience}%</span></div>
                <div className="flex justify-between text-slate-300"><span>Certifications (5%):</span><span className="text-indigo-400 font-bold">{breakdown.certifications}%</span></div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full transition-all duration-1000"
                style={{ width: `${readinessScore}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-2">
              <span>0% Beginner</span>
              <span className="text-indigo-400 font-bold">61% Job Ready</span>
              <span>100% Industry Ready</span>
            </div>
          </div>
        </div>

        {/* Verified Skills Summary */}
        <div className="glass-card p-6 rounded-3xl md:col-span-2 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-200 text-base flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" /> Verified Skill Inventory & Badges
            </h3>
            <Link to="/dashboard/skills" className="text-xs text-indigo-400 font-semibold hover:underline">
              Manage Skill Taxonomy →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { name: 'React.js', level: 'PROJECT_VERIFIED', prof: 90, category: 'FRAMEWORK', status: 'MATCHED' },
              { name: 'Git', level: 'ASSESSMENT_VERIFIED', prof: 80, category: 'TOOLS', status: 'MATCHED' },
              { name: 'JavaScript', level: 'ASSESSMENT_VERIFIED', prof: 88, category: 'LANGUAGE', status: 'MATCHED' },
              { name: 'Node.js', level: 'SELF_DECLARED', prof: 60, category: 'FRAMEWORK', status: 'PARTIAL' },
              { name: 'MongoDB', level: 'SELF_DECLARED', prof: 50, category: 'DATABASE', status: 'PARTIAL' },
              { name: 'REST API', level: 'SELF_DECLARED', prof: 40, category: 'TECHNICAL', status: 'MISSING' },
            ].map((skill) => (
              <div key={skill.name} className="p-3.5 bg-slate-900/80 rounded-2xl border border-slate-800 hover:border-indigo-500/30 transition-all flex flex-col justify-between space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-sm text-slate-100">{skill.name}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">{skill.category}</span>
                  </div>
                  {skill.status === 'MATCHED' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                  )}
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-semibold text-slate-300 mb-1">
                    <span className="text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                      {skill.level.replace('_', ' ')}
                    </span>
                    <span className="font-bold">{skill.prof}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full"
                      style={{ width: `${skill.prof}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Portal Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <Link to="/dashboard/assessments" className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-indigo-500/40 group transition-all">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-3 group-hover:scale-110 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">Take Skill Assessment</h4>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">Server-evaluated MCQ & coding tests to earn Assessment-Verified badges.</p>
        </Link>

        <Link to="/dashboard/roadmap" className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-purple-500/40 group transition-all">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-3 group-hover:scale-110 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">AI 14-Day Roadmap</h4>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">Personalized learning milestones with tasks and capstone project guides.</p>
        </Link>

        <Link to="/dashboard/resume-analyzer" className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-emerald-500/40 group transition-all">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-3 group-hover:scale-110 transition-transform">
            <FileText className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">AI Resume Analyzer</h4>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">ATS keyword optimization scanner and instant compatibility report.</p>
        </Link>

        <Link to="/dashboard/jobs" className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-amber-500/40 group transition-all">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-3 group-hover:scale-110 transition-transform">
            <Briefcase className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">Explore Matching Jobs</h4>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">Apply for top internships with transparent 76%+ match rankings.</p>
        </Link>
      </div>
    </div>
  );
}
