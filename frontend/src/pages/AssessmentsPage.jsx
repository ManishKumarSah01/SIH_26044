import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Award, Clock, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState([]);
  const [activeAssessment, setActiveAssessment] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);

  useEffect(() => {
    fetchAssessments();
  }, []);

  useEffect(() => {
    let timer;
    if (activeAssessment && timeLeft > 0 && !result) {
      timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [activeAssessment, timeLeft, result]);

  const fetchAssessments = async () => {
    try {
      const res = await api.get('/assessments');
      if (res.data.success) {
        setAssessments(res.data.data);
      }
    } catch (e) {
      console.warn('Assessments loaded in fallback mode.');
    }
  };

  const startTest = async (id) => {
    setLoading(true);
    setResult(null);
    setAnswers({});
    try {
      const res = await api.get(`/assessments/${id}`);
      if (res.data.success) {
        setActiveAssessment(res.data.data);
        setQuestions(res.data.data.questions || []);
        setTimeLeft((res.data.data.timeLimitMinutes || 10) * 60);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectAnswer = (qIdx, optIdx) => {
    setAnswers({ ...answers, [qIdx]: optIdx });
  };

  const handleSubmit = async () => {
    if (!activeAssessment) return;
    setLoading(true);
    const formattedAnswers = Object.keys(answers).map((k) => ({
      questionIndex: Number(k),
      selectedOptionIndex: answers[k],
    }));

    try {
      const res = await api.post(`/assessments/${activeAssessment.id || 'assess_js_01'}/submit`, {
        answers: formattedAnswers,
        timeTakenSeconds: (activeAssessment.timeLimitMinutes * 60) - timeLeft,
      });
      if (res.data.success) {
        setResult(res.data.data);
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
        <h1 className="text-2xl font-bold text-white">Skill Verification Assessment Engine</h1>
        <p className="text-slate-400 text-sm mt-1">Server-evaluated MCQ & Coding skill tests to earn Assessment-Verified Badges</p>
      </div>

      {!activeAssessment ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {assessments.map((item) => (
            <div key={item._id || item.id} className="glass-card p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {item.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {item.timeLimitMinutes} mins
                  </span>
                </div>
                <h3 className="font-bold text-lg text-white mb-2">{item.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Pass score: {item.passScore}%. Evaluates key conceptual depth and practical knowledge for {item.skillName}.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">Skill: {item.skillName}</span>
                <button
                  onClick={() => startTest(item._id || item.id || 'assess_js_01')}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5"
                >
                  <span>Start Assessment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : result ? (
        /* Result Screen */
        <div className="glass-panel p-8 rounded-2xl max-w-2xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto border border-indigo-500/30">
            {result.passed ? <ShieldCheck className="w-8 h-8 text-emerald-400" /> : <AlertTriangle className="w-8 h-8 text-amber-400" />}
          </div>

          <div>
            <h2 className="text-2xl font-extrabold text-white">{result.assessmentTitle}</h2>
            <p className="text-slate-400 text-sm mt-1">{result.feedback}</p>
          </div>

          <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800 inline-flex items-center gap-8 text-center">
            <div>
              <p className="text-xs text-slate-400 font-mono">SCORE</p>
              <p className="text-3xl font-black gradient-text">{result.score}%</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-xs text-slate-400 font-mono">CORRECT</p>
              <p className="text-2xl font-bold text-white">{result.correctCount} / {result.totalQuestions}</p>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div>
              <p className="text-xs text-slate-400 font-mono">BADGE</p>
              <p className="text-xs font-mono font-bold text-emerald-400">{result.verificationGranted}</p>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => setActiveAssessment(null)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all"
            >
              Back to Assessments
            </button>
          </div>
        </div>
      ) : (
        /* Quiz Active Interface */
        <div className="glass-panel p-6 rounded-2xl max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="font-bold text-lg text-white">{activeAssessment.title}</h2>
              <span className="text-xs text-indigo-400 font-mono">Skill: {activeAssessment.skillName}</span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300 text-xs font-mono font-semibold">
              <Clock className="w-4 h-4 text-indigo-400" />
              <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>

          <div className="space-y-6">
            {questions.map((q, qIdx) => (
              <div key={qIdx} className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 space-y-3">
                <p className="font-semibold text-slate-200 text-sm">
                  {qIdx + 1}. {q.questionText}
                </p>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => (
                    <label
                      key={optIdx}
                      className={`flex items-center gap-3 p-3 rounded-lg border text-xs cursor-pointer transition-colors ${
                        answers[qIdx] === optIdx
                          ? 'bg-indigo-600/20 border-indigo-500 text-white font-medium'
                          : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question_${qIdx}`}
                        checked={answers[qIdx] === optIdx}
                        onChange={() => handleSelectAnswer(qIdx, optIdx)}
                        className="accent-indigo-500"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-slate-800">
            <button
              onClick={() => setActiveAssessment(null)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Cancel Test
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-indigo-600/25 transition-all"
            >
              {loading ? 'Evaluating...' : 'Submit Assessment'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
