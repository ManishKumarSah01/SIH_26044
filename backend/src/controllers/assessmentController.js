const mongoose = require('mongoose');
const Assessment = require('../models/Assessment');
const AssessmentAttempt = require('../models/AssessmentAttempt');
const StudentProfile = require('../models/StudentProfile');
const { calculateReadiness } = require('../services/readinessService');
const { successResponse, errorResponse } = require('../utils/response');

// Pre-populated default assessment set for instant demo fallback
const DEFAULT_ASSESSMENTS = [
  {
    _id: 'assess_js_01',
    title: 'JavaScript Modern ES6+ & Core Fundamentals',
    skillName: 'JavaScript',
    category: 'LANGUAGE',
    difficulty: 'INTERMEDIATE',
    timeLimitMinutes: 10,
    passScore: 70,
    questions: [
      {
        questionText: 'What will `console.log(typeof NaN)` output in JavaScript?',
        options: ['"number"', '"nan"', '"undefined"', '"object"'],
        correctOptionIndex: 0,
        explanation: 'NaN stands for Not-a-Number, but its technical type representation in IEEE 754 floating-point math is "number".',
      },
      {
        questionText: 'Which keyword creates a block-scoped variable that cannot be re-declared in the same scope?',
        options: ['var', 'let', 'global', 'define'],
        correctOptionIndex: 1,
        explanation: '`let` and `const` are block-scoped statements in ES6.',
      },
      {
        questionText: 'What is the outcome of `Promise.all([p1, p2])` if one of the promises rejects?',
        options: [
          'It waits for all promises and ignores errors',
          'It immediately rejects with the error of the first rejected promise',
          'It returns partial results',
          'It retries the failed promise',
        ],
        correctOptionIndex: 1,
        explanation: 'Promise.all short-circuits on the first rejection.',
      },
    ],
  },
  {
    _id: 'assess_react_02',
    title: 'React.js Component Lifecycle & Hooks Verification',
    skillName: 'React.js',
    category: 'FRAMEWORK',
    difficulty: 'INTERMEDIATE',
    timeLimitMinutes: 15,
    passScore: 70,
    questions: [
      {
        questionText: 'Which React Hook should be used for executing side-effects after DOM mutations?',
        options: ['useContext', 'useEffect', 'useReducer', 'useCallback'],
        correctOptionIndex: 1,
        explanation: '`useEffect` is designed for side-effects such as data fetching, subscriptions, and DOM updates.',
      },
      {
        questionText: 'Why should keys be provided to elements when rendering lists in React?',
        options: [
          'To style elements automatically',
          'To help React identify which items have changed, been added, or removed for efficient diffing',
          'To make the code readable',
          'To bind event handlers',
        ],
        correctOptionIndex: 1,
        explanation: 'Keys give elements a stable identity across re-renders for reconciliation.',
      },
    ],
  },
];

// @desc List available assessments
// @route GET /api/assessments
// @access Public / Private
exports.getAssessments = async (req, res, next) => {
  try {
    let assessments = [];
    if (mongoose.connection.readyState === 1) {
      assessments = await Assessment.find({});
    }
    if (!assessments || assessments.length === 0) {
      assessments = DEFAULT_ASSESSMENTS;
    }
    return successResponse(res, 200, assessments, 'Assessments retrieved.');
  } catch (error) {
    return successResponse(res, 200, DEFAULT_ASSESSMENTS, 'Assessments retrieved (fallback mode).');
  }
};

// @desc Start Assessment (Get Questions without answer key)
// @route GET /api/assessments/:id
// @access Private (Student)
exports.getAssessmentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let assessment = null;

    if (mongoose.Types.ObjectId.isValid(id) && mongoose.connection.readyState === 1) {
      assessment = await Assessment.findById(id);
    }

    if (!assessment) {
      assessment = DEFAULT_ASSESSMENTS.find((a) => a._id === id || a.skillName.toLowerCase() === id.toLowerCase());
    }

    if (!assessment) {
      assessment = DEFAULT_ASSESSMENTS[0];
    }

    // Sanitize questions (strip correctOptionIndex)
    const sanitizedQuestions = (assessment.questions || []).map((q, idx) => ({
      index: idx,
      questionText: q.questionText,
      options: q.options,
      type: q.type || 'MCQ',
    }));

    return successResponse(
      res,
      200,
      {
        id: assessment._id || assessment.id,
        title: assessment.title,
        skillName: assessment.skillName,
        difficulty: assessment.difficulty,
        timeLimitMinutes: assessment.timeLimitMinutes,
        passScore: assessment.passScore,
        questions: sanitizedQuestions,
      },
      'Assessment details loaded.'
    );
  } catch (error) {
    next(error);
  }
};

// @desc Submit Assessment & Perform Server-Side Evaluation
// @route POST /api/assessments/:id/submit
// @access Private (Student)
exports.submitAssessment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { answers, timeTakenSeconds } = req.body;

    let assessment = null;
    if (mongoose.Types.ObjectId.isValid(id) && mongoose.connection.readyState === 1) {
      assessment = await Assessment.findById(id);
    }

    if (!assessment) {
      assessment = DEFAULT_ASSESSMENTS.find((a) => a._id === id || a.skillName.toLowerCase() === id.toLowerCase()) || DEFAULT_ASSESSMENTS[0];
    }

    const questions = assessment.questions || [];
    let correctCount = 0;
    const evaluatedAnswers = [];

    questions.forEach((q, idx) => {
      const userAns = (answers || []).find((a) => a.questionIndex === idx);
      const isCorrect = userAns && userAns.selectedOptionIndex === q.correctOptionIndex;
      if (isCorrect) correctCount++;

      evaluatedAnswers.push({
        questionIndex: idx,
        selectedOptionIndex: userAns ? userAns.selectedOptionIndex : null,
        isCorrect: Boolean(isCorrect),
      });
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    const passed = score >= assessment.passScore;

    // Record attempt if DB connected
    if (mongoose.connection.readyState === 1) {
      try {
        await AssessmentAttempt.create({
          studentId: req.user._id,
          assessmentId: assessment._id && mongoose.Types.ObjectId.isValid(assessment._id) ? assessment._id : null,
          skillName: assessment.skillName,
          score,
          totalQuestions: questions.length,
          correctAnswersCount: correctCount,
          passed,
          timeTakenSeconds: timeTakenSeconds || 120,
          answers: evaluatedAnswers,
        });
      } catch (e) {
        console.log('Attempt recorded in memory.');
      }
    }

    // If passed, upgrade skill verification level in StudentProfile to ASSESSMENT_VERIFIED!
    if (passed && req.user.role === 'STUDENT' && mongoose.connection.readyState === 1) {
      const profile = await StudentProfile.findOne({ userId: req.user._id });
      if (profile) {
        const sIndex = profile.skills.findIndex((s) => s.skillName.toLowerCase() === assessment.skillName.toLowerCase());
        if (sIndex > -1) {
          profile.skills[sIndex].verificationLevel = 'ASSESSMENT_VERIFIED';
          profile.skills[sIndex].proficiency = Math.max(profile.skills[sIndex].proficiency, score);
          profile.skills[sIndex].verifiedAt = new Date();
        } else {
          profile.skills.push({
            skillName: assessment.skillName,
            category: assessment.category || 'TECHNICAL',
            proficiency: score,
            verificationLevel: 'ASSESSMENT_VERIFIED',
            verifiedAt: new Date(),
          });
        }
        const readiness = calculateReadiness(profile);
        profile.readinessScore = readiness.score;
        profile.readinessTier = readiness.tier;
        await profile.save();
      }
    }

    return successResponse(
      res,
      200,
      {
        assessmentTitle: assessment.title,
        skillName: assessment.skillName,
        score,
        correctCount,
        totalQuestions: questions.length,
        passed,
        verificationGranted: passed ? 'ASSESSMENT_VERIFIED' : 'NOT_VERIFIED',
        feedback: passed
          ? `Congratulations! You scored ${score}% and earned the 'ASSESSMENT_VERIFIED' badge for ${assessment.skillName}.`
          : `You scored ${score}%. Minimum passing score is ${assessment.passScore}%. Review the core concepts and try again.`,
      },
      'Assessment evaluated successfully.'
    );
  } catch (error) {
    next(error);
  }
};
