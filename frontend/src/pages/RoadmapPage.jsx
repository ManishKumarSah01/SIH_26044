import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Sparkles, BookOpen, CheckCircle2, Clock, Calendar, ArrowUpRight, Code, Target } from 'lucide-react';

export default function RoadmapPage() {
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const fetchRoadmap = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/career-roadmap', { targetRole: 'Full Stack Software Engineer' });
      if (res.data.success) {
        setRoadmap(res.data.data);
      }
    } catch (e) {
      console.warn('Roadmap loaded in fallback mode.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Learning Roadmap Engine</span>
          </div>
          <h1 className="text-2xl font-bold text-white">14-Day Action Plan: {roadmap?.targetRole || 'Full Stack Software Engineer'}</h1>
          <p className="text-slate-400 text-sm mt-1">Personalized step-by-step milestones to close identified skill gaps</p>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Generating personalized AI career roadmap...
        </div>
      ) : (
        <div className="space-y-6">
          {(roadmap?.steps || []).map((step, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-extrabold text-sm font-mono">
                    #{idx + 1}
                  </span>
                  <div>
                    <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md font-semibold">
                      {step.dayRange}
                    </span>
                    <h3 className="font-bold text-lg text-white mt-0.5">{step.skill}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <Clock className="w-4 h-4 text-indigo-400" />
                  <span>{step.estimatedEffort}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80">
                  <p className="text-xs font-semibold uppercase text-slate-400 font-mono mb-1">Why Needed</p>
                  <p className="text-slate-300 text-xs leading-relaxed">{step.whyNeeded}</p>
                </div>

                <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/80">
                  <p className="text-xs font-semibold uppercase text-indigo-400 font-mono mb-1 flex items-center gap-1">
                    <Code className="w-3.5 h-3.5" /> Practice Task
                  </p>
                  <p className="text-slate-200 text-xs font-medium leading-relaxed">{step.practiceTask}</p>
                </div>
              </div>

              {step.learningResources && step.learningResources.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs font-semibold text-slate-400 font-mono mb-2">Curated Learning Resources:</p>
                  <div className="flex flex-wrap gap-2">
                    {step.learningResources.map((res, rIdx) => (
                      <a
                        key={rIdx}
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-indigo-300 bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-800/50 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors"
                      >
                        <span>{res.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
