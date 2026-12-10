# SkillBridge AI — Academia to Industry Placement Ecosystem (SIH26044)

> Production-grade SaaS platform built for **Smart India Hackathon (SIH26044)**: Portal for Academia–Industry Collaboration for Skill Mapping, Internships, and Placement.

---

## 🚀 Overview

SkillBridge AI bridges the gap between classroom skill acquisition and industry placement through:
1. **Normalized Skill & Assessment Verification Engine**: Server-side evaluated MCQ/Coding tests to grant `ASSESSMENT_VERIFIED` credentials.
2. **Deterministic Readiness Scoring**: Transparent formula combining Technical Skills (40%), Assessments (20%), Projects (15%), Experience (10%), Certifications (5%), Soft Skills (5%), and Profile (5%).
3. **Explainable Candidate Ranking**: Weighted candidate-job matching matrix (50% Tech, 20% Assessment, 10% Projects, 10% Exp, 5% Edu, 5% Soft Skills).
4. **AI 14-Day Career Roadmap**: Actionable milestone planner generated from missing skill gaps.
5. **Curriculum-Gap & Industry Demand Analytics**: Compares real-time industry skill demand against institutional student inventory to recommend target bootcamps.

---

## ⚡ Quick Start & SIH Demo Accounts

### 1. Installation

```bash
# Clone repository
git clone https://github.com/demo/skillbridge-ai.git
cd "SIH 2026"

# Setup Backend
cd backend
npm install
node src/jobs/seed.js   # Seed demo database
npm run dev

# Setup Frontend (In another terminal)
cd ../frontend
npm install
npm run dev
```

### 2. Demo User Credentials

| Role | Email | Password | Primary Feature View |
| :--- | :--- | :--- | :--- |
| 👨‍🎓 **STUDENT** | `student@demo.com` | `password123` | Readiness gauge (68%), Skill Gap & AI 14-Day Roadmap, Job Applications |
| 💼 **INDUSTRY** | `recruiter@demo.com` | `password123` | Recruiter Candidate Ranking (Manish 92%, Naman 88%), Explainable Match |
| 👩‍🏫 **FACULTY** | `faculty@demo.com` | `password123` | Department Student Monitoring, Project Credential Verification |
| 🏛️ **INSTITUTION ADMIN** | `admin@inst.com` | `password123` | Placement Analytics, Industry Skill Demand vs Curriculum Gap |
| ⚡ **PLATFORM ADMIN** | `admin@platform.com` | `password123` | Platform global management & security audit |

---

## 📁 Repository Structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # DB, JWT setup
│   │   ├── controllers/     # Auth, Student, Job, Assessment, Application, AI, Analytics
│   │   ├── middleware/      # Auth, RBAC, Error Handler, Rate Limiting
│   │   ├── models/          # User, StudentProfile, Job, Application, Assessment, etc.
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # readinessService, matchingService, skillGapService, aiService
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Navbar, Sidebar, ProtectedRoute
│   │   ├── context/         # AuthContext
│   │   ├── layouts/         # MainLayout, DashboardLayout
│   │   ├── pages/           # Landing, Login, Register, Dashboards, Assessments, SkillGap, Roadmap, Portfolio
│   │   ├── services/        # Axios API client
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```
