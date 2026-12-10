const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const IndustryProfile = require('../models/IndustryProfile');
const FacultyProfile = require('../models/FacultyProfile');
const Institution = require('../models/Institution');
const Skill = require('../models/Skill');
const Assessment = require('../models/Assessment');
const Job = require('../models/Job');
const Application = require('../models/Application');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skillbridge_ai';
    console.log(`Connecting to MongoDB for seeding at: ${mongoUri}`);
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });

    console.log('Clearing existing collections...');
    await User.deleteMany({});
    await StudentProfile.deleteMany({});
    await IndustryProfile.deleteMany({});
    await FacultyProfile.deleteMany({});
    await Institution.deleteMany({});
    await Skill.deleteMany({});
    await Assessment.deleteMany({});
    await Job.deleteMany({});
    await Application.deleteMany({});

    console.log('Seeding Users and Profiles...');
    
    // 1. Student Demo User
    const studentUser = await User.create({
      name: 'Manish',
      email: 'student@demo.com',
      password: 'password123',
      role: 'STUDENT',
    });

    await StudentProfile.create({
      userId: studentUser._id,
      college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
      branch: 'Computer Science & Engineering',
      year: '3rd Year',
      cgpa: 8.9,
      careerGoal: 'Full Stack Software Engineer',
      portfolioSlug: 'manish-demo',
      skills: [
        { skillName: 'React.js', category: 'FRAMEWORK', proficiency: 90, verificationLevel: 'PROJECT_VERIFIED' },
        { skillName: 'Git', category: 'TOOLS', proficiency: 80, verificationLevel: 'ASSESSMENT_VERIFIED' },
        { skillName: 'JavaScript', category: 'LANGUAGE', proficiency: 88, verificationLevel: 'ASSESSMENT_VERIFIED' },
        { skillName: 'Node.js', category: 'FRAMEWORK', proficiency: 60, verificationLevel: 'SELF_DECLARED' },
        { skillName: 'MongoDB', category: 'DATABASE', proficiency: 50, verificationLevel: 'SELF_DECLARED' },
        { skillName: 'REST API', category: 'TECHNICAL', proficiency: 40, verificationLevel: 'SELF_DECLARED' },
      ],
      softSkills: [
        { name: 'Problem Solving', rating: 90 },
        { name: 'Team Collaboration', rating: 85 },
      ],
      projects: [
        {
          title: 'SkillBridge Micro-SaaS Platform',
          description: 'Full stack AI-powered skill mapping and placement matching portal using React, Node.js, and MongoDB.',
          techStack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
          liveUrl: 'https://skillbridge-demo.vercel.app',
          repoUrl: 'https://github.com/demo/skillbridge',
          verified: true,
        },
      ],
      readinessScore: 68,
      readinessTier: 'Job Ready',
      profileCompleteness: 85,
    });

    // 2. Industry Recruiter Demo User
    const recruiterUser = await User.create({
      name: 'Sarah Jenkins',
      email: 'recruiter@demo.com',
      password: 'password123',
      role: 'INDUSTRY',
    });

    const industryProfile = await IndustryProfile.create({
      userId: recruiterUser._id,
      companyName: 'NexGen Cloud Solutions',
      industry: 'Information Technology & Cloud Services',
      website: 'https://nexgencloud.demo',
      description: 'Leading provider of enterprise multi-cloud orchestration and AI platform engineering solutions.',
      companySize: '250-500',
      location: 'Bengaluru, India',
      isVerifiedCompany: true,
    });

    // 3. Faculty Demo User
    const facultyUser = await User.create({
      name: 'Dr. A. K. Sharma',
      email: 'faculty@demo.com',
      password: 'password123',
      role: 'FACULTY',
    });

    await FacultyProfile.create({
      userId: facultyUser._id,
      institutionName: 'SIRTE, Bhopal',
      department: 'Computer Science & Engineering',
      designation: 'Professor & Head of Placement Committee',
    });

    // 4. Institution Admin Demo User
    const instAdminUser = await User.create({
      name: 'Dean of Academic Affairs',
      email: 'admin@inst.com',
      password: 'password123',
      role: 'INSTITUTION_ADMIN',
    });

    await Institution.create({
      name: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
      code: 'SIRTE-2026',
      type: 'ENGINEERING_COLLEGE',
      location: 'Bhopal, Madhya Pradesh',
      adminUserId: instAdminUser._id,
      totalStudents: 1240,
      placementRate: 78.5,
    });

    // 5. Platform Admin Demo User
    await User.create({
      name: 'System Super Admin',
      email: 'admin@platform.com',
      password: 'password123',
      role: 'PLATFORM_ADMIN',
    });

    console.log('Seeding Jobs...');
    const job1 = await Job.create({
      companyId: industryProfile._id,
      companyName: 'NexGen Cloud Solutions',
      title: 'Full Stack Software Engineer Intern',
      type: 'INTERNSHIP',
      employmentType: 'Internship',
      location: 'Bengaluru, India',
      workMode: 'Hybrid',
      stipend: '₹45,000 / month',
      salaryRange: '₹45,000 / month',
      durationMonths: 6,
      description: 'Join our core platform engineering team to build scalable microservices using React, Node.js, and MongoDB.',
      responsibilities: [
        'Develop modern responsive web UI components using React.js and Tailwind CSS',
        'Build secure RESTful APIs with Node.js, Express, and JWT authentication',
        'Optimize database queries and schema performance in MongoDB',
      ],
      requiredSkills: [
        { skillName: 'React.js', minProficiency: 75, isMandatory: true },
        { skillName: 'Node.js', minProficiency: 70, isMandatory: true },
        { skillName: 'Git', minProficiency: 60, isMandatory: true },
        { skillName: 'MongoDB', minProficiency: 65, isMandatory: false },
        { skillName: 'REST API', minProficiency: 70, isMandatory: false },
      ],
      minCGPA: 7.5,
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      active: true,
    });

    console.log('Seeding Applications & Candidate Rankings...');
    await Application.create({
      studentId: studentUser._id,
      jobId: job1._id,
      status: 'SHORTLISTED',
      matchScore: 92,
      matchDetails: {
        overallScore: 92,
        skillScore: 95,
        assessmentScore: 90,
        projectScore: 90,
        experienceScore: 80,
        matchedSkills: ['React.js', 'Node.js', 'Git', 'MongoDB', 'REST API'],
        partialSkills: [],
        missingSkills: [],
        explanation: 'Manish matches 92% of job requirements. Verified skills cover 5 of 5 required competencies with top assessment scores.',
      },
    });

    console.log('\n=======================================================');
    console.log('✅ Demo Database Seed Completed Successfully!');
    console.log('=======================================================');
    console.log('Demo Login Credentials:');
    console.log(' 👨‍🎓 STUDENT:          student@demo.com / password123');
    console.log(' 💼 INDUSTRY:         recruiter@demo.com / password123');
    console.log(' 👩‍🏫 FACULTY:          faculty@demo.com / password123');
    console.log(' 🏛️ INSTITUTION ADMIN: admin@inst.com / password123');
    console.log(' ⚡ PLATFORM ADMIN:   admin@platform.com / password123');
    console.log('=======================================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding demo data:', error);
    process.exit(1);
  }
};

seedData();
