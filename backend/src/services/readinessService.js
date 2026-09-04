/**
 * Readiness Calculation Service
 * Transparent Formula:
 * - Technical Skills: 40%
 * - Assessment: 20%
 * - Projects: 15%
 * - Experience: 10%
 * - Certifications: 5%
 * - Soft Skills: 5%
 * - Profile Completeness: 5%
 * 
 * Levels:
 * 0–40: Beginner
 * 41–60: Developing
 * 61–75: Job Ready
 * 76–90: Highly Ready
 * 91–100: Industry Ready
 */

const calculateReadiness = (profile) => {
  if (!profile) {
    return { score: 0, tier: 'Beginner', breakdown: {} };
  }

  // 1. Technical Skills Score (Max 100 * 0.40)
  const skills = profile.skills || [];
  let techSkillsScore = 0;
  if (skills.length > 0) {
    const avgSkillProficiency = skills.reduce((acc, curr) => acc + (curr.proficiency || 50), 0) / skills.length;
    // Boost score if verified
    const verifiedBonus = skills.filter((s) => s.verificationLevel && s.verificationLevel !== 'SELF_DECLARED').length * 5;
    techSkillsScore = Math.min(100, avgSkillProficiency + verifiedBonus);
  }

  // 2. Assessment Score (Max 100 * 0.20)
  const verifiedSkillsCount = skills.filter((s) => s.verificationLevel === 'ASSESSMENT_VERIFIED').length;
  const assessmentScore = Math.min(100, verifiedSkillsCount * 25);

  // 3. Projects Score (Max 100 * 0.15)
  const projects = profile.projects || [];
  const projectScore = Math.min(100, projects.length * 35);

  // 4. Experience Score (Max 100 * 0.10)
  const experience = profile.experience || [];
  const expScore = Math.min(100, experience.length * 50);

  // 5. Certifications Score (Max 100 * 0.05)
  const certs = profile.certifications || [];
  const certScore = Math.min(100, certs.length * 40);

  // 6. Soft Skills Score (Max 100 * 0.05)
  const soft = profile.softSkills || [];
  let softScore = 0;
  if (soft.length > 0) {
    softScore = soft.reduce((acc, curr) => acc + (curr.rating || 70), 0) / soft.length;
  }

  // 7. Profile Completeness (Max 100 * 0.05)
  let completeness = 30;
  if (profile.cgpa) completeness += 10;
  if (profile.careerGoal) completeness += 10;
  if (skills.length >= 3) completeness += 20;
  if (projects.length >= 1) completeness += 15;
  if (profile.resumeUrl || profile.githubUrl) completeness += 15;
  completeness = Math.min(100, completeness);

  // Weighted Sum Calculation
  const totalScore = Math.round(
    techSkillsScore * 0.40 +
    assessmentScore * 0.20 +
    projectScore * 0.15 +
    expScore * 0.10 +
    certScore * 0.05 +
    softScore * 0.05 +
    completeness * 0.05
  );

  let tier = 'Beginner';
  if (totalScore >= 91) tier = 'Industry Ready';
  else if (totalScore >= 76) tier = 'Highly Ready';
  else if (totalScore >= 61) tier = 'Job Ready';
  else if (totalScore >= 41) tier = 'Developing';

  return {
    score: totalScore,
    tier,
    breakdown: {
      technicalSkills: Math.round(techSkillsScore),
      assessments: Math.round(assessmentScore),
      projects: Math.round(projectScore),
      experience: Math.round(expScore),
      certifications: Math.round(certScore),
      softSkills: Math.round(softScore),
      completeness: Math.round(completeness),
    },
  };
};

module.exports = { calculateReadiness };
