import React from 'react';
import { useParams } from 'react-router-dom';
import { Sparkles, ShieldCheck, Award, CheckCircle2, Github, Linkedin, ExternalLink, Mail, MapPin, GraduationCap } from 'lucide-react';

const SIRTE_PORTFOLIOS = {
  'manish-demo': {
    name: 'Manish',
    title: 'Full Stack Software Engineer',
    college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
    branch: 'Computer Science & Engineering',
    year: '3rd Year',
    cgpa: 8.9,
    readinessScore: 68,
    readinessTier: 'Job Ready',
    bio: 'Passionate MERN full-stack developer and AI systems enthusiast from SIRTE Bhopal building scalable microservices and high-performance React web applications.',
    skills: [
      { name: 'React.js', level: 'PROJECT_VERIFIED', prof: 90 },
      { name: 'Git', level: 'ASSESSMENT_VERIFIED', prof: 80 },
      { name: 'JavaScript', level: 'ASSESSMENT_VERIFIED', prof: 88 },
      { name: 'Node.js', level: 'SELF_DECLARED', prof: 60 },
      { name: 'MongoDB', level: 'SELF_DECLARED', prof: 50 },
    ],
    projects: [
      {
        title: 'SkillBridge Micro-SaaS Platform',
        description: 'Full stack AI-powered skill mapping and placement matching portal with deterministic candidate ranking.',
        tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
        link: 'https://skillbridge-demo.vercel.app',
      },
    ],
  },
  'naman-demo': {
    name: 'Naman',
    title: 'Backend & Distributed Systems Developer',
    college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
    branch: 'Information Technology',
    year: '3rd Year',
    cgpa: 8.6,
    readinessScore: 62,
    readinessTier: 'Job Ready',
    bio: 'SIRTE Bhopal IT undergraduate focused on distributed storage, Go microservices, and cloud-native container orchestration.',
    skills: [
      { name: 'Node.js', level: 'ASSESSMENT_VERIFIED', prof: 85 },
      { name: 'Docker', level: 'PROJECT_VERIFIED', prof: 82 },
      { name: 'Python', level: 'ASSESSMENT_VERIFIED', prof: 80 },
      { name: 'MongoDB', level: 'SELF_DECLARED', prof: 70 },
    ],
    projects: [
      {
        title: 'Distributed Key-Value Database',
        description: 'Fault-tolerant key-value store with Raft consensus and containerized deployment.',
        tech: ['Go', 'Raft Consensus', 'Docker'],
        link: 'https://kv-store.vercel.app',
      },
    ],
  },
  'pintu-demo': {
    name: 'Pintu',
    title: 'IoT & Full Stack Systems Engineer',
    college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
    branch: 'Electronics Engineering',
    year: '4th Year',
    cgpa: 8.1,
    readinessScore: 78,
    readinessTier: 'Highly Ready',
    bio: 'SIRTE Bhopal final-year engineer building real-time IoT telemetry pipelines and React monitoring dashboards.',
    skills: [
      { name: 'C++', level: 'ASSESSMENT_VERIFIED', prof: 88 },
      { name: 'Python', level: 'PROJECT_VERIFIED', prof: 82 },
      { name: 'React.js', level: 'PROJECT_VERIFIED', prof: 78 },
      { name: 'Embedded C', level: 'FACULTY_VERIFIED', prof: 85 },
    ],
    projects: [
      {
        title: 'IoT Smart Energy Monitoring System',
        description: 'Real-time telemetry ingestion with MQTT brokers and live React power analytics dashboard.',
        tech: ['C++', 'MQTT', 'ESP32', 'React.js'],
        link: 'https://smart-energy-iot.vercel.app',
      },
    ],
  },
  'neeraj-demo': {
    name: 'Neeraj',
    title: 'Cloud & Full Stack Developer',
    college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
    branch: 'Computer Science & Engineering',
    year: '3rd Year',
    cgpa: 8.4,
    readinessScore: 65,
    readinessTier: 'Job Ready',
    bio: 'SIRTE Bhopal CSE student specializing in JavaScript web platforms, REST APIs, and automated CI/CD workflows.',
    skills: [
      { name: 'JavaScript', level: 'ASSESSMENT_VERIFIED', prof: 84 },
      { name: 'React.js', level: 'PROJECT_VERIFIED', prof: 80 },
      { name: 'Git', level: 'ASSESSMENT_VERIFIED', prof: 82 },
      { name: 'Node.js', level: 'SELF_DECLARED', prof: 68 },
    ],
    projects: [
      {
        title: 'Cloud CI/CD Deployment Pipeline',
        description: 'Automated build, test, and container deployment pipeline for MERN microservices.',
        tech: ['React.js', 'Node.js', 'Docker', 'GitHub Actions'],
        link: 'https://cloud-pipeline-demo.vercel.app',
      },
    ],
  },
};

export default function DigitalPortfolio() {
  const { username } = useParams();
  const student = SIRTE_PORTFOLIOS[username] || SIRTE_PORTFOLIOS['manish-demo'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
      {/* Hero Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-indigo-500/20 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SkillBridge Verified Digital Portfolio</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{student.name}</h1>
            <p className="text-lg text-indigo-300 font-semibold mt-1">{student.title}</p>
            <p className="text-slate-400 text-sm mt-2 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-slate-500" />
              <span>{student.college} • {student.branch} (CGPA {student.cgpa})</span>
            </p>
          </div>

          <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 font-mono uppercase">Readiness Gauge</span>
            <p className="text-4xl font-black gradient-text my-1">{student.readinessScore}%</p>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
              {student.readinessTier}
            </span>
          </div>
        </div>

        <p className="mt-6 text-slate-300 text-sm leading-relaxed max-w-3xl">{student.bio}</p>
      </div>

      {/* Verified Skills Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" /> Verified Credentials & Skill Matrix
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {student.skills.map((s) => (
            <div key={s.name} className="glass-card p-4 rounded-2xl space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white text-sm">{s.name}</span>
                <span className="text-xs text-indigo-400 font-bold">{s.prof}%</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded inline-block">
                ✓ {s.level.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Projects */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" /> Verified Projects
        </h2>
        <div className="space-y-4">
          {student.projects.map((p, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-white">{p.title}</h3>
                <a href={p.link} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 flex items-center gap-1 hover:underline">
                  <span>Live Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">{p.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {p.tech.map((t) => (
                  <span key={t} className="bg-slate-900 text-slate-300 text-[10px] font-mono px-2.5 py-1 rounded-md border border-slate-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
