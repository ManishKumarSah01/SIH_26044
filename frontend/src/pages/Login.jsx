import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, ArrowRight, ShieldCheck, GraduationCap, Briefcase, User, Building2 } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, error } = useAuth();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate('/dashboard');
    }
  };

  const handleQuickLogin = async (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
    setLoading(true);
    const success = await login(demoEmail, 'password123');
    setLoading(false);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 mx-auto mb-3">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Sign In to SkillBridge <span className="gradient-text">AI</span></h2>
          <p className="text-slate-400 text-sm mt-1">SIH26044 Platform Access Engine</p>
        </div>

        {/* 1-Click Demo Logins */}
        <div className="glass-panel p-4 rounded-2xl mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-3 text-center">
            ⚡ Quick SIH Demo Logins
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleQuickLogin('student@demo.com')}
              className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/60 hover:bg-indigo-600/20 hover:border-indigo-500/40 border border-slate-700/50 text-left transition-all text-xs"
            >
              <GraduationCap className="w-4 h-4 text-indigo-400" />
              <div>
                <p className="font-semibold text-slate-200">Manish</p>
                <p className="text-[10px] text-slate-400">SIRTE Student</p>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('recruiter@demo.com')}
              className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/60 hover:bg-purple-600/20 hover:border-purple-500/40 border border-slate-700/50 text-left transition-all text-xs"
            >
              <Briefcase className="w-4 h-4 text-purple-400" />
              <div>
                <p className="font-semibold text-slate-200">Sarah (NexGen)</p>
                <p className="text-[10px] text-slate-400">Industry Recruiter</p>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('faculty@demo.com')}
              className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/60 hover:bg-emerald-600/20 hover:border-emerald-500/40 border border-slate-700/50 text-left transition-all text-xs"
            >
              <User className="w-4 h-4 text-emerald-400" />
              <div>
                <p className="font-semibold text-slate-200">Dr. A. K. Sharma</p>
                <p className="text-[10px] text-slate-400">Faculty</p>
              </div>
            </button>

            <button
              onClick={() => handleQuickLogin('admin@inst.com')}
              className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/60 hover:bg-amber-600/20 hover:border-amber-500/40 border border-slate-700/50 text-left transition-all text-xs"
            >
              <Building2 className="w-4 h-4 text-amber-400" />
              <div>
                <p className="font-semibold text-slate-200">Academic Dean</p>
                <p className="text-[10px] text-slate-400">Institution Admin</p>
              </div>
            </button>
          </div>
        </div>

        {/* Form Card */}
        <div className="glass-card p-6 rounded-2xl shadow-xl">
          {error && (
            <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@demo.com"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-indigo-600/25 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-indigo-400 font-semibold hover:underline">
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
