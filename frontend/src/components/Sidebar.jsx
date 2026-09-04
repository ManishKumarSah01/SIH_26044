import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Award,
  CheckSquare,
  BarChart3,
  Map,
  FileText,
  Briefcase,
  Send,
  UserCheck,
  Building2,
  Users,
  PieChart,
  BookOpen,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export default function Sidebar() {
  const { user } = useAuth();
  const role = user?.role || 'STUDENT';

  const studentLinks = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Skill Profile', path: '/dashboard/skills', icon: Award },
    { name: 'Assessments', path: '/dashboard/assessments', icon: CheckSquare },
    { name: 'Skill Gap', path: '/dashboard/skill-gap', icon: BarChart3 },
    { name: 'AI Roadmap', path: '/dashboard/roadmap', icon: Map },
    { name: 'AI Resume Analyzer', path: '/dashboard/resume-analyzer', icon: FileText },
    { name: 'Jobs & Internships', path: '/dashboard/jobs', icon: Briefcase },
    { name: 'Applications', path: '/dashboard/applications', icon: Send },
    { name: 'Digital Portfolio', path: `/student/${user?.name ? user.name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-demo' : 'rahul-verma-demo'}`, icon: UserCheck },
  ];

  const industryLinks = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Recruiter Candidate Ranking', path: '/dashboard/candidates', icon: Users },
    { name: 'Post Job / Internship', path: '/dashboard/jobs/manage', icon: Briefcase },
    { name: 'Industry Challenges', path: '/dashboard/challenges', icon: Sparkles },
    { name: 'Analytics', path: '/dashboard/analytics', icon: PieChart },
  ];

  const facultyLinks = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Department Students', path: '/dashboard/students-monitoring', icon: Users },
    { name: 'Verify Skills / Projects', path: '/dashboard/verifications', icon: CheckSquare },
    { name: 'Industry Collaboration', path: '/dashboard/collaboration', icon: Building2 },
  ];

  const institutionLinks = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Placement Analytics', path: '/dashboard/placement-analytics', icon: PieChart },
    { name: 'Curriculum Gap Analysis', path: '/dashboard/curriculum-gap', icon: BookOpen },
    { name: 'Industry Skill Demand', path: '/dashboard/industry-demand', icon: BarChart3 },
  ];

  const adminLinks = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'User Management', path: '/dashboard/users-manage', icon: Users },
    { name: 'Institutions', path: '/dashboard/institutions-manage', icon: Building2 },
    { name: 'Skill Taxonomy', path: '/dashboard/skills-manage', icon: Award },
    { name: 'System Security & Audit', path: '/dashboard/system-audit', icon: ShieldCheck },
  ];

  let links = studentLinks;
  if (role === 'INDUSTRY') links = industryLinks;
  else if (role === 'FACULTY') links = facultyLinks;
  else if (role === 'INSTITUTION_ADMIN') links = institutionLinks;
  else if (role === 'PLATFORM_ADMIN') links = adminLinks;

  return (
    <aside className="w-64 bg-slate-900/80 border-r border-slate-800 min-h-[calc(100vh-4rem)] p-4">
      <div className="mb-6 px-3 py-2 bg-slate-800/40 rounded-xl border border-slate-700/50">
        <p className="text-xs text-slate-400 font-medium">Logged in as</p>
        <p className="font-semibold text-white truncate text-sm">{user?.name}</p>
        <span className="inline-block mt-1 text-[10px] font-mono bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">
          {user?.role}
        </span>
      </div>

      <nav className="space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
