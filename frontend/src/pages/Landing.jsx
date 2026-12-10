import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Target, Zap, Users, Building2, BookOpen, CheckCircle, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Landing() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>SIH 2026 Problem Statement SIH26044 Solution</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto leading-tight"
        >
          From Classroom Skills to <span className="gradient-text">Industry Careers</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed"
        >
          The complete ecosystem connecting <strong className="text-white">Students ↔ Faculty ↔ Institutions ↔ Industry</strong> for skill mapping, assessment-verified credentials, transparent placement matching, and curriculum-gap analytics.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/register"
            className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold text-base shadow-xl shadow-indigo-600/30 transition-all flex items-center gap-2 group"
          >
            <span>Launch Platform</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/login"
            className="glass-card hover:bg-slate-800/80 text-slate-200 border border-slate-700/80 px-8 py-4 rounded-xl font-semibold text-base transition-all"
          >
            Explore Demo Accounts
          </Link>
        </motion.div>

        {/* Feature Highlights Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
          <div className="glass-card p-6 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">Verified Skill Mapping</h3>
            <p className="text-slate-400 text-sm mt-2">
              Server-evaluated MCQ & coding assessments elevate skills from self-declared to Assessment Verified badges.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">Transparent Matching</h3>
            <p className="text-slate-400 text-sm mt-2">
              Weighted candidate matching algorithm (50% Tech, 20% Assessment, 10% Projects) with explainable score breakdowns.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4">
              <BarChart2 className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">Curriculum Gap Engine</h3>
            <p className="text-slate-400 text-sm mt-2">
              Compares active industry job demand against student skill inventory to recommend targeted institutional bootcamps.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">AI Learning Roadmap</h3>
            <p className="text-slate-400 text-sm mt-2">
              Generates personalized 14-day action plans tailored to missing competencies with resources and practice tasks.
            </p>
          </div>
        </div>
      </section>

      {/* SIH Story Flow Banner */}
      <section className="bg-slate-900/60 border-y border-slate-800/80 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">SIH 2026 End-to-End Presentation Workflow</h2>
          <p className="text-slate-400 text-sm mb-8">Tested and validated full-stack story connecting all 4 ecosystem stakeholders</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
            <span className="bg-slate-800 text-indigo-300 px-3.5 py-2 rounded-lg border border-slate-700">1. Student Assessment</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 text-indigo-300 px-3.5 py-2 rounded-lg border border-slate-700">2. Skill Gap & Readiness (68%)</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 text-indigo-300 px-3.5 py-2 rounded-lg border border-slate-700">3. AI 14-Day Roadmap</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 text-indigo-300 px-3.5 py-2 rounded-lg border border-slate-700">4. Internship Application</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 text-indigo-300 px-3.5 py-2 rounded-lg border border-slate-700">5. Recruiter Candidate Ranking (Manish 92%)</span>
            <span className="text-slate-600">→</span>
            <span className="bg-slate-800 text-indigo-300 px-3.5 py-2 rounded-lg border border-slate-700">6. Curriculum Gap Analytics</span>
          </div>
        </div>
      </section>
    </div>
  );
}
