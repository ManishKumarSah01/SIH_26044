import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Award, Plus, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function SkillsPage() {
  const { profile } = useAuth();
  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState('TECHNICAL');
  const [proficiency, setProficiency] = useState(70);
  const [skillsList, setSkillsList] = useState(
    profile?.skills || [
      { skillName: 'React.js', category: 'FRAMEWORK', proficiency: 90, verificationLevel: 'PROJECT_VERIFIED' },
      { skillName: 'Git', category: 'TOOLS', proficiency: 80, verificationLevel: 'ASSESSMENT_VERIFIED' },
      { skillName: 'JavaScript', category: 'LANGUAGE', proficiency: 88, verificationLevel: 'ASSESSMENT_VERIFIED' },
      { skillName: 'Node.js', category: 'FRAMEWORK', proficiency: 60, verificationLevel: 'SELF_DECLARED' },
      { skillName: 'MongoDB', category: 'DATABASE', proficiency: 50, verificationLevel: 'SELF_DECLARED' },
      { skillName: 'REST API', category: 'TECHNICAL', proficiency: 40, verificationLevel: 'SELF_DECLARED' },
    ]
  );

  const handleAddSkill = async (e) => {
    e.preventDefault();
    if (!skillName) return;

    try {
      const res = await api.post('/students/skills', { skillName, category, proficiency });
      if (res.data.success) {
        setSkillsList(res.data.data);
        setSkillName('');
      }
    } catch (e) {
      // Memory fallback
      setSkillsList([
        ...skillsList,
        { skillName, category, proficiency, verificationLevel: 'SELF_DECLARED' },
      ]);
      setSkillName('');
    }
  };

  const getVerificationBadge = (level) => {
    switch (level) {
      case 'ASSESSMENT_VERIFIED':
        return <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-indigo-400" /> Assessment Verified</span>;
      case 'PROJECT_VERIFIED':
        return <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-purple-400" /> Project Verified</span>;
      case 'FACULTY_VERIFIED':
        return <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1"><Award className="w-3 h-3 text-emerald-400" /> Faculty Verified</span>;
      default:
        return <span className="bg-slate-800 text-slate-400 border border-slate-700 text-[10px] font-mono px-2 py-0.5 rounded-full">Self Declared</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Skill Management & Verification</h1>
          <p className="text-slate-400 text-sm mt-1">Normalized Skill Taxonomy with Verified Badges</p>
        </div>
      </div>

      {/* Add Skill Form */}
      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
          <Plus className="w-4 h-4 text-indigo-400" /> Add New Skill to Inventory
        </h3>
        <form onSubmit={handleAddSkill} className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Skill Name</label>
            <input
              type="text"
              required
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              placeholder="e.g. AWS, Docker, Python"
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
            >
              {['TECHNICAL', 'FRAMEWORK', 'DATABASE', 'TOOLS', 'CLOUD', 'DEVOPS', 'LANGUAGE', 'SOFT_SKILL'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Proficiency Level ({proficiency}%)</label>
            <input
              type="range"
              min="10"
              max="100"
              value={proficiency}
              onChange={(e) => setProficiency(Number(e.target.value))}
              className="w-full accent-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4 py-2 rounded-xl text-sm transition-all shadow-md shadow-indigo-600/20"
          >
            Add Skill
          </button>
        </form>
      </div>

      {/* Skill List Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {skillsList.map((s, idx) => (
          <div key={idx} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-bold text-white text-base">{s.skillName}</h4>
                <span className="text-[10px] text-slate-400 uppercase font-mono">{s.category}</span>
              </div>
              {getVerificationBadge(s.verificationLevel)}
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-300 font-semibold mb-1">
                <span>Proficiency</span>
                <span>{s.proficiency}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full"
                  style={{ width: `${s.proficiency}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
