import React, { useState } from 'react';
import api from '../services/api';
import { FileText, Sparkles, CheckCircle2, AlertTriangle, Upload, ArrowRight } from 'lucide-react';

export default function ResumeAnalyzerPage() {
  const [resumeText, setResumeText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/ai/resume-analysis', { resumeText });
      if (res.data.success) {
        setAnalysis(res.data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Resume Parsing Engine</span>
        </div>
        <h1 className="text-2xl font-bold text-white">AI Resume & ATS Compatibility Analyzer</h1>
        <p className="text-slate-400 text-sm mt-1">Extract skills, check ATS compatibility, and receive optimization suggestions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <h3 className="font-bold text-slate-200 text-base flex items-center gap-2">
            <Upload className="w-4 h-4 text-emerald-400" /> Resume Content Input
          </h3>

          <form onSubmit={handleAnalyze} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Paste Resume Text or Key Bullet Points</label>
              <textarea
                rows={10}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste work experience, projects, education, and technical skill lists here..."
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl p-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 rounded-xl shadow-lg shadow-emerald-600/25 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Analyze Resume with AI</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          {analysis ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="font-bold text-lg text-white">ATS Analysis Results</h3>
                  <p className="text-xs text-slate-400">{analysis.summary}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 font-mono">ATS SCORE</span>
                  <p className="text-3xl font-black text-emerald-400">{analysis.atsCompatibilityScore}%</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase text-slate-400 font-mono mb-2">Detected Technical Skills:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.detectedSkills.map((s) => (
                    <span key={s} className="bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 text-xs px-2.5 py-1 rounded-md font-mono">
                      ✓ {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase text-rose-400 font-mono mb-2">Missing High-Demand Keywords:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.missingSkills.map((s) => (
                    <span key={s} className="bg-rose-500/10 text-rose-300 border border-rose-500/20 text-xs px-2.5 py-1 rounded-md font-mono">
                      + {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase text-indigo-400 font-mono mb-2">ATS Optimization Suggestions:</h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {analysis.atsSuggestions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-indigo-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="my-auto text-center text-slate-500 py-12">
              <FileText className="w-12 h-12 text-slate-700 mx-auto mb-3" />
              <p className="text-sm font-medium">No analysis generated yet.</p>
              <p className="text-xs mt-1">Paste your resume content on the left to run AI ATS evaluation.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
