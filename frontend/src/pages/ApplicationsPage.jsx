import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Send, CheckCircle2, Clock, Calendar, Sparkles, Building2, ChevronRight } from 'lucide-react';

export default function ApplicationsPage() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    setLoading(true);
    try {
      const res = await api.get('/applications');
      if (res.data.success) {
        setApps(res.data.data);
      }
    } catch (e) {
      console.warn('Applications loaded in fallback mode.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'SELECTED':
        return <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-3 py-1 rounded-full font-bold">Selected 🎉</span>;
      case 'INTERVIEW':
        return <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs px-3 py-1 rounded-full font-bold">Interview Scheduled 📅</span>;
      case 'SHORTLISTED':
        return <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs px-3 py-1 rounded-full font-bold">Shortlisted ⭐</span>;
      case 'UNDER_REVIEW':
        return <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs px-3 py-1 rounded-full font-bold">Under Review ⏳</span>;
      default:
        return <span className="bg-slate-800 text-slate-300 border border-slate-700 text-xs px-3 py-1 rounded-full font-bold">Applied 📝</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Application Tracking Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Real-time status updates and recruitment pipeline progress</p>
      </div>

      <div className="space-y-4">
        {apps.map((app) => (
          <div key={app._id} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full">
                    {app.jobId?.companyName || 'NexGen Cloud Solutions'}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Applied {new Date(app.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>
                <h3 className="font-bold text-xl text-white">{app.jobId?.title || 'Full Stack Software Engineer Intern'}</h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-mono">MATCH SCORE</span>
                  <p className="text-xl font-extrabold text-indigo-400">{app.matchScore}%</p>
                </div>
                {getStatusBadge(app.status)}
              </div>
            </div>

            {/* Application Progress Timeline */}
            <div className="pt-4 border-t border-slate-800/80">
              <p className="text-xs font-mono text-slate-400 mb-3 uppercase">Recruitment Pipeline Timeline:</p>
              <div className="flex items-center justify-between text-xs max-w-xl mx-auto">
                {['APPLIED', 'UNDER_REVIEW', 'SHORTLISTED', 'INTERVIEW', 'SELECTED'].map((step, idx) => {
                  const statuses = ['APPLIED', 'UNDER_REVIEW', 'SHORTLISTED', 'INTERVIEW', 'SELECTED'];
                  const currentIdx = statuses.indexOf(app.status);
                  const isDone = currentIdx >= idx;
                  return (
                    <React.Fragment key={step}>
                      <div className="flex flex-col items-center gap-1.5">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                          isDone ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-slate-800 text-slate-500'
                        }`}>
                          {idx + 1}
                        </div>
                        <span className={`text-[10px] font-mono ${isDone ? 'text-slate-200 font-semibold' : 'text-slate-600'}`}>
                          {step.replace('_', ' ')}
                        </span>
                      </div>
                      {idx < 4 && (
                        <div className={`flex-1 h-0.5 mx-2 ${isDone ? 'bg-indigo-600' : 'bg-slate-800'}`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Match Explanation */}
            {app.matchDetails?.explanation && (
              <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800 text-xs text-slate-300">
                <span className="font-semibold text-indigo-400">Match Insights: </span>
                <span>{app.matchDetails.explanation}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
