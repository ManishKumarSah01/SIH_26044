import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-800/80 py-8 bg-slate-950 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 SkillBridge AI — SIH26044 Platform for Academia-Industry Collaboration.</p>
          <div className="flex gap-6 text-xs text-slate-500 font-mono">
            <span>Deterministic Scoring v2.4</span>
            <span>SIH2026 Architecture</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
