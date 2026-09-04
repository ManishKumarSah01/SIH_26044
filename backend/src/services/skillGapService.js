/**
 * Skill Gap Analysis Engine
 * Compares student skills with target role / job requirements
 */

const ROLE_BENCHMARKS = {
  'Full Stack Software Engineer': [
    { skill: 'React.js', targetScore: 80 },
    { skill: 'Git', targetScore: 70 },
    { skill: 'Node.js', targetScore: 75 },
    { skill: 'MongoDB', targetScore: 70 },
    { skill: 'REST API', targetScore: 75 },
    { skill: 'JavaScript', targetScore: 85 },
    { skill: 'Docker', targetScore: 60 },
    { skill: 'AWS', targetScore: 50 },
  ],
  'Frontend Developer': [
    { skill: 'React.js', targetScore: 85 },
    { skill: 'JavaScript', targetScore: 90 },
    { skill: 'HTML/CSS', targetScore: 90 },
    { skill: 'TypeScript', targetScore: 70 },
    { skill: 'Tailwind CSS', targetScore: 80 },
    { skill: 'Git', targetScore: 75 },
  ],
  'Backend Developer': [
    { skill: 'Node.js', targetScore: 85 },
    { skill: 'MongoDB', targetScore: 80 },
    { skill: 'REST API', targetScore: 85 },
    { skill: 'Express.js', targetScore: 80 },
    { skill: 'SQL/PostgreSQL', targetScore: 75 },
    { skill: 'Docker', targetScore: 65 },
  ],
  'AI / Machine Learning Engineer': [
    { skill: 'Python', targetScore: 90 },
    { skill: 'PyTorch / TensorFlow', targetScore: 80 },
    { skill: 'Data Structures', targetScore: 85 },
    { skill: 'SQL', targetScore: 75 },
    { skill: 'Machine Learning', targetScore: 80 },
  ],
};

const analyzeSkillGap = (studentProfile, targetRole = 'Full Stack Software Engineer') => {
  const benchmark = ROLE_BENCHMARKS[targetRole] || ROLE_BENCHMARKS['Full Stack Software Engineer'];
  const studentSkills = studentProfile?.skills || [];

  const skillMap = {};
  studentSkills.forEach((s) => {
    skillMap[s.skillName.toLowerCase()] = s.proficiency || 50;
  });

  const matchedSkills = [];
  const partialSkills = [];
  const missingSkills = [];
  const gapAnalysis = [];

  benchmark.forEach((item) => {
    const sNameLower = item.skill.toLowerCase();
    const currentScore = skillMap[sNameLower] || 0;
    const targetScore = item.targetScore;
    const diff = currentScore - targetScore;

    let status = 'MISSING';
    if (currentScore >= targetScore) {
      status = 'MATCHED';
      matchedSkills.push(item.skill);
    } else if (currentScore > 0) {
      status = 'PARTIAL';
      partialSkills.push(item.skill);
    } else {
      status = 'MISSING';
      missingSkills.push(item.skill);
    }

    gapAnalysis.push({
      skill: item.skill,
      currentProficiency: currentScore,
      targetProficiency: targetScore,
      status, // MATCHED, PARTIAL, MISSING
      gapPercentage: Math.max(0, Math.round(((targetScore - currentScore) / targetScore) * 100)),
    });
  });

  const overallCoverage = Math.round(
    (gapAnalysis.filter((g) => g.status === 'MATCHED').length / benchmark.length) * 100
  );

  return {
    targetRole,
    overallCoverage,
    matchedSkills,
    partialSkills,
    missingSkills,
    gapAnalysis,
  };
};

module.exports = { analyzeSkillGap, ROLE_BENCHMARKS };
