import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import SkillsPage from './pages/SkillsPage';
import AssessmentsPage from './pages/AssessmentsPage';
import SkillGapPage from './pages/SkillGapPage';
import RoadmapPage from './pages/RoadmapPage';
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage';
import JobsPage from './pages/JobsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import DigitalPortfolio from './pages/DigitalPortfolio';
import RecruiterDashboard from './pages/RecruiterDashboard';
import InstitutionDashboard from './pages/InstitutionDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function DashboardRoleRouter() {
  const { user } = useAuth();
  if (user?.role === 'INDUSTRY') return <RecruiterDashboard />;
  if (user?.role === 'INSTITUTION_ADMIN') return <InstitutionDashboard />;
  if (user?.role === 'FACULTY') return <FacultyDashboard />;
  return <StudentDashboard />;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/student/:username" element={<DigitalPortfolio />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardRoleRouter />} />
            <Route path="/dashboard/skills" element={<SkillsPage />} />
            <Route path="/dashboard/assessments" element={<AssessmentsPage />} />
            <Route path="/dashboard/skill-gap" element={<SkillGapPage />} />
            <Route path="/dashboard/roadmap" element={<RoadmapPage />} />
            <Route path="/dashboard/resume-analyzer" element={<ResumeAnalyzerPage />} />
            <Route path="/dashboard/jobs" element={<JobsPage />} />
            <Route path="/dashboard/jobs/manage" element={<JobsPage />} />
            <Route path="/dashboard/applications" element={<ApplicationsPage />} />
            <Route path="/dashboard/candidates" element={<RecruiterDashboard />} />
            <Route path="/dashboard/placement-analytics" element={<InstitutionDashboard />} />
            <Route path="/dashboard/curriculum-gap" element={<InstitutionDashboard />} />
            <Route path="/dashboard/industry-demand" element={<InstitutionDashboard />} />
            <Route path="/dashboard/students-monitoring" element={<FacultyDashboard />} />
            <Route path="/dashboard/verifications" element={<FacultyDashboard />} />
            <Route path="/dashboard/collaboration" element={<FacultyDashboard />} />
            <Route path="/dashboard/challenges" element={<RecruiterDashboard />} />
            <Route path="/dashboard/analytics" element={<RecruiterDashboard />} />
            <Route path="/dashboard/users-manage" element={<InstitutionDashboard />} />
            <Route path="/dashboard/institutions-manage" element={<InstitutionDashboard />} />
            <Route path="/dashboard/skills-manage" element={<SkillsPage />} />
            <Route path="/dashboard/system-audit" element={<InstitutionDashboard />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
