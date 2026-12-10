const { getStudentProfileOrFallback } = require('./studentController');
const { generateCareerRoadmapAI, analyzeResumeAI } = require('../services/aiService');
const { analyzeSkillGap } = require('../services/skillGapService');
const { successResponse } = require('../utils/response');

exports.analyzeResume = async (req, res, next) => {
  try {
    const analysis = await analyzeResumeAI(req.body.resumeText || '');
    return successResponse(res, 200, analysis, 'Resume analyzed successfully.');
  } catch (error) {
    next(error);
  }
};

exports.getSkillGapAI = async (req, res, next) => {
  try {
    const profile = await getStudentProfileOrFallback(req.user?._id);
    const targetRole = req.body.targetRole || profile?.careerGoal || 'Full Stack Software Engineer';
    const skillGap = analyzeSkillGap(profile, targetRole);

    return successResponse(res, 200, skillGap, 'Skill gap computed.');
  } catch (error) {
    next(error);
  }
};

exports.generateRoadmapAI = async (req, res, next) => {
  try {
    const profile = await getStudentProfileOrFallback(req.user?._id);
    const targetRole = req.body.targetRole || profile?.careerGoal || 'Full Stack Software Engineer';
    const skillGap = analyzeSkillGap(profile, targetRole);

    const roadmap = await generateCareerRoadmapAI(profile, skillGap);

    return successResponse(res, 200, roadmap, 'AI Career roadmap generated.');
  } catch (error) {
    next(error);
  }
};
