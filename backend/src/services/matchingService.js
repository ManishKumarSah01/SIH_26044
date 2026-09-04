/**
 * Deterministic Candidate-Job Matching Engine
 * Weights:
 * - Technical skills 50%
 * - Assessment verified skills 20%
 * - Projects 10%
 * - Experience 10%
 * - Education & CGPA 5%
 * - Soft skills 5%
 */

const calculateJobMatch = (studentProfile, job) => {
  if (!studentProfile || !job) {
    return {
      overallScore: 0,
      skillScore: 0,
      assessmentScore: 0,
      projectScore: 0,
      experienceScore: 0,
      matchedSkills: [],
      partialSkills: [],
      missingSkills: [],
      explanation: 'Insufficient data for match calculation.',
    };
  }

  const studentSkills = studentProfile.skills || [];
  const reqSkills = job.requiredSkills || [];

  const skillMap = {};
  studentSkills.forEach((s) => {
    skillMap[s.skillName.toLowerCase()] = {
      proficiency: s.proficiency || 50,
      verificationLevel: s.verificationLevel || 'SELF_DECLARED',
    };
  });

  let totalWeight = 0;
  let earnedTechPoints = 0;
  let earnedAssessmentPoints = 0;

  const matchedSkills = [];
  const partialSkills = [];
  const missingSkills = [];

  if (reqSkills.length > 0) {
    reqSkills.forEach((req) => {
      const sName = req.skillName;
      const sLower = sName.toLowerCase();
      const minProf = req.minProficiency || 60;
      const weight = req.isMandatory ? 2 : 1;

      totalWeight += weight;

      if (skillMap[sLower]) {
        const studentProf = skillMap[sLower].proficiency;
        const verLevel = skillMap[sLower].verificationLevel;

        if (studentProf >= minProf) {
          earnedTechPoints += 100 * weight;
          matchedSkills.push(sName);
        } else {
          earnedTechPoints += (studentProf / minProf) * 100 * weight;
          partialSkills.push(sName);
        }

        if (verLevel === 'ASSESSMENT_VERIFIED' || verLevel === 'INDUSTRY_VERIFIED' || verLevel === 'FACULTY_VERIFIED') {
          earnedAssessmentPoints += 100 * weight;
        } else if (verLevel === 'PROJECT_VERIFIED') {
          earnedAssessmentPoints += 70 * weight;
        } else {
          earnedAssessmentPoints += 40 * weight;
        }
      } else {
        missingSkills.push(sName);
      }
    });
  } else {
    // If job has no specific skills listed, default to 70%
    earnedTechPoints = 70;
    earnedAssessmentPoints = 70;
    totalWeight = 1;
  }

  const skillScore = Math.round(totalWeight > 0 ? earnedTechPoints / totalWeight : 50);
  const assessmentScore = Math.round(totalWeight > 0 ? earnedAssessmentPoints / totalWeight : 50);

  // Projects Match (10%)
  const projectsCount = (studentProfile.projects || []).length;
  const projectScore = Math.min(100, projectsCount * 40);

  // Experience Match (10%)
  const expCount = (studentProfile.experience || []).length;
  const experienceScore = Math.min(100, expCount * 50);

  // Education / CGPA (5%)
  const cgpa = studentProfile.cgpa || 7.0;
  const minCgpa = job.minCGPA || 6.0;
  const eduScore = cgpa >= minCgpa ? 100 : Math.round((cgpa / minCgpa) * 100);

  // Soft Skills (5%)
  const softSkillsCount = (studentProfile.softSkills || []).length;
  const softScore = Math.min(100, softSkillsCount * 30);

  // Overall Weighted Score
  const overallScore = Math.round(
    skillScore * 0.50 +
    assessmentScore * 0.20 +
    projectScore * 0.10 +
    experienceScore * 0.10 +
    eduScore * 0.05 +
    softScore * 0.05
  );

  // Human Readable Explanation
  let explanation = `Candidate matches ${overallScore}% of requirements. Verified skills cover ${matchedSkills.length} of ${reqSkills.length} required competencies. `;
  if (matchedSkills.length > 0) {
    explanation += `Strong alignment in ${matchedSkills.join(', ')}. `;
  }
  if (missingSkills.length > 0) {
    explanation += `Growth recommended in ${missingSkills.join(', ')}. `;
  }

  return {
    overallScore,
    skillScore,
    assessmentScore,
    projectScore,
    experienceScore,
    matchedSkills,
    partialSkills,
    missingSkills,
    explanation,
  };
};

module.exports = { calculateJobMatch };
