const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

// Search jobs
router.post('/search', jobController.searchJobs);

// Personalized matches
router.get('/matches/:resumeId', jobController.getPersonalizedMatches);

// Skill gap analysis
router.post('/skill-gap-analysis', jobController.analyzeSkillGap);

// Job details
router.get('/:jobId', jobController.getJobDetails);

// Salary stats
router.get('/salary-stats', jobController.getSalaryStats);

// Top companies
router.get('/top-companies', jobController.getTopCompanies);

// Categories
router.get('/categories', jobController.getCategories);

module.exports = router;