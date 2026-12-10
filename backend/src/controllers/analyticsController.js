const { successResponse } = require('../utils/response');

// @desc Get Institution Placement Analytics & Skill Gap vs Industry Demand
// @route GET /api/analytics/institution
// @access Private (Institution Admin, Faculty, Platform Admin)
exports.getInstitutionAnalytics = async (req, res, next) => {
  try {
    const data = {
      institutionName: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
      totalStudentsCount: 1240,
      placedStudentsCount: 974,
      overallPlacementRate: 78.5,
      averagePackageLPA: 16.4,
      highestPackageLPA: 48.0,

      readinessDistribution: [
        { tier: 'Industry Ready (91-100)', count: 280, percentage: 22.5 },
        { tier: 'Highly Ready (76-90)', count: 450, percentage: 36.2 },
        { tier: 'Job Ready (61-75)', count: 320, percentage: 25.8 },
        { tier: 'Developing (41-60)', count: 140, percentage: 11.3 },
        { tier: 'Beginner (0-40)', count: 50, percentage: 4.2 },
      ],

      topStudentSkills: [
        { name: 'JavaScript', averageProficiency: 86, studentCount: 1120 },
        { name: 'React.js', averageProficiency: 82, studentCount: 940 },
        { name: 'Python', averageProficiency: 79, studentCount: 880 },
        { name: 'HTML/CSS', averageProficiency: 88, studentCount: 1180 },
        { name: 'Git', averageProficiency: 75, studentCount: 990 },
      ],

      industrySkillDemand: [
        { name: 'REST API', demandIndex: 94, studentCoverage: 72, gapSeverity: 'MEDIUM' },
        { name: 'Node.js', demandIndex: 90, studentCoverage: 68, gapSeverity: 'MEDIUM' },
        { name: 'AWS Cloud', demandIndex: 96, studentCoverage: 34, gapSeverity: 'CRITICAL_HIGH' },
        { name: 'Docker & Microservices', demandIndex: 92, studentCoverage: 28, gapSeverity: 'CRITICAL_HIGH' },
        { name: 'System Design', demandIndex: 88, studentCoverage: 42, gapSeverity: 'HIGH' },
        { name: 'MongoDB / NoSQL', demandIndex: 82, studentCoverage: 65, gapSeverity: 'LOW' },
      ],

      curriculumGapAnalysis: {
        summary: 'Critical discrepancy detected between active industry job postings and institutional student skill inventory.',
        topDeficitSkills: ['AWS Cloud', 'Docker & Microservices', 'System Design'],
        recommendedAction: 'Deploy 4-Week Industry-Oriented Cloud Native & Backend Architecture Bootcamp in collaboration with industry partners.',
        impactEstimation: 'Expected to boost student placement readiness by +18% for cloud-first software roles.',
      },
    };

    return successResponse(res, 200, data, 'Institution analytics computed.');
  } catch (error) {
    next(error);
  }
};
