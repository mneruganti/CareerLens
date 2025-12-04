const adzunaService = require('../services/adzunaService');
const Resume = require('../models/Resume');

const jobController = {};

/**
 * Search for jobs based on user input
 * POST /api/jobs/search
 * Body: { what: "data analyst", where: "San Francisco", page: 1, resultsPerPage: 20 }
 */
jobController.searchJobs = async (req, res) => {
    try {
        const { what, where, resultsPerPage, page, sortBy, salaryMin, salaryMax } = req.body;

        if (!what) {
            return res.status(400).json({
                success: false,
                message: 'Job title or keywords (what) is required'
            });
        }

        const results = await adzunaService.searchJobs({
            what,
            where,
            resultsPerPage,
            page,
            sortBy,
            salaryMin,
            salaryMax
        });

        res.status(200).json(results);
    } catch (error) {
        console.error('Job search error:', error);
        res.status(500).json({
            success: false,
            message: 'Error searching for jobs',
            error: error.message
        });
    }
};

/**
 * Get personalized job matches for a user based on their resume
 * GET /api/jobs/matches/:resumeId
 */
jobController.getPersonalizedMatches = async (req, res) => {
    try {
        const { resumeId } = req.params;
        const { location, resultsPerPage = 20 } = req.query;

        // Get user's resume/profile
        const resume = await Resume.findById(resumeId);

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: 'Resume not found'
            });
        }

        // Extract user's target role or current role
        // For now, we'll use a simple approach - you can enhance this with AI
        const searchTerm = resume.targetRole || resume.currentRole || 'software engineer';

        // Search for relevant jobs
        const jobResults = await adzunaService.searchJobs({
            what: searchTerm,
            where: location || resume.location || '',
            resultsPerPage,
            sortBy: 'relevance'
        });

        if (!jobResults.success) {
            return res.status(500).json(jobResults);
        }

        // Calculate match scores (basic implementation)
        const matchedJobs = jobResults.jobs.map(job => {
            const matchScore = calculateMatchScore(resume, job);
            return {
                ...job,
                matchScore,
                matchReason: generateMatchReason(resume, job, matchScore)
            };
        });

        // Sort by match score
        matchedJobs.sort((a, b) => b.matchScore - a.matchScore);

        res.status(200).json({
            success: true,
            userProfile: {
                name: resume.name,
                email: resume.email,
                skills: resume.skills || []
            },
            totalJobs: matchedJobs.length,
            jobs: matchedJobs
        });
    } catch (error) {
        console.error('Personalized match error:', error);
        res.status(500).json({
            success: false,
            message: 'Error generating personalized matches',
            error: error.message
        });
    }
};

/**
 * Get job details by ID
 * GET /api/jobs/:jobId
 */
jobController.getJobDetails = async (req, res) => {
    try {
        const { jobId } = req.params;
        const result = await adzunaService.getJobDetails(jobId);

        if (!result.success) {
            return res.status(404).json(result);
        }

        res.status(200).json(result);
    } catch (error) {
        console.error('Job details error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching job details',
            error: error.message
        });
    }
};

/**
 * Get salary statistics for a job title
 * GET /api/jobs/salary-stats?what=data analyst&where=San Francisco
 */
jobController.getSalaryStats = async (req, res) => {
    try {
        const { what, where } = req.query;

        if (!what) {
            return res.status(400).json({
                success: false,
                message: 'Job title (what) is required'
            });
        }

        const result = await adzunaService.getSalaryStats(what, where);
        res.status(200).json(result);
    } catch (error) {
        console.error('Salary stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching salary statistics',
            error: error.message
        });
    }
};

/**
 * Get top companies in a category
 * GET /api/jobs/top-companies?category=it-jobs
 */
jobController.getTopCompanies = async (req, res) => {
    try {
        const { category = 'it-jobs' } = req.query;
        const result = await adzunaService.getTopCompanies(category);
        res.status(200).json(result);
    } catch (error) {
        console.error('Top companies error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching top companies',
            error: error.message
        });
    }
};

/**
 * Get available job categories
 * GET /api/jobs/categories
 */
jobController.getCategories = async (req, res) => {
    try {
        const result = await adzunaService.getCategories();
        res.status(200).json(result);
    } catch (error) {
        console.error('Categories error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching categories',
            error: error.message
        });
    }
};

/**
 * Analyze skill gaps for a user
 * POST /api/jobs/skill-gap-analysis
 * Body: { resumeId: "xxx", targetJobTitle: "Senior Data Analyst", location: "San Francisco" }
 */
jobController.analyzeSkillGap = async (req, res) => {
    try {
        const { resumeId, targetJobTitle, location } = req.body;

        if (!resumeId || !targetJobTitle) {
            return res.status(400).json({
                success: false,
                message: 'resumeId and targetJobTitle are required'
            });
        }

        // Get user's resume
        const resume = await Resume.findById(resumeId);
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: 'Resume not found'
            });
        }

        // Get jobs in target role
        const jobResults = await adzunaService.searchJobsWithSkills(
            targetJobTitle,
            location
        );

        if (!jobResults.success) {
            return res.status(500).json(jobResults);
        }

        // Aggregate required skills from all jobs
        const requiredSkillsMap = {};
        jobResults.jobs.forEach(job => {
            job.requiredSkills.forEach(skill => {
                requiredSkillsMap[skill] = (requiredSkillsMap[skill] || 0) + 1;
            });
        });

        // Convert to array and sort by frequency
        const requiredSkills = Object.entries(requiredSkillsMap)
            .map(([skill, count]) => ({
                skill,
                frequency: count,
                percentage: ((count / jobResults.jobs.length) * 100).toFixed(1)
            }))
            .sort((a, b) => b.frequency - a.frequency);

        // Identify skill gaps
        const userSkills = (resume.skills || []).map(s => s.toLowerCase());
        const skillGaps = requiredSkills.filter(
            rs => !userSkills.includes(rs.skill.toLowerCase())
        );

        res.status(200).json({
            success: true,
            analysis: {
                targetRole: targetJobTitle,
                jobsAnalyzed: jobResults.jobs.length,
                currentSkills: resume.skills || [],
                requiredSkills: requiredSkills.slice(0, 15), // Top 15 skills
                skillGaps: skillGaps.slice(0, 10), // Top 10 gaps
                matchPercentage: calculateOverallMatch(resume.skills || [], requiredSkills)
            }
        });
    } catch (error) {
        console.error('Skill gap analysis error:', error);
        res.status(500).json({
            success: false,
            message: 'Error analyzing skill gaps',
            error: error.message
        });
    }
};

// Helper Functions

/**
 * Calculate match score between resume and job (0-100)
 */
function calculateMatchScore(resume, job) {
    let score = 50; // Base score

    const userSkills = (resume.skills || []).map(s => s.toLowerCase());
    const jobDescription = job.description.toLowerCase();

    // Check skill matches
    let skillMatches = 0;
    userSkills.forEach(skill => {
        if (jobDescription.includes(skill)) {
            skillMatches++;
        }
    });

    // Add points for skill matches (up to 40 points)
    if (userSkills.length > 0) {
        const skillMatchPercentage = (skillMatches / userSkills.length) * 100;
        score += (skillMatchPercentage * 0.4);
    }

    // Location match (up to 10 points)
    if (resume.location && job.location.city) {
        if (job.location.city.toLowerCase().includes(resume.location.toLowerCase())) {
            score += 10;
        }
    }

    return Math.min(Math.round(score), 100);
}

/**
 * Generate match reason text
 */
function generateMatchReason(resume, job, matchScore) {
    const userSkills = (resume.skills || []).map(s => s.toLowerCase());
    const jobDescription = job.description.toLowerCase();

    const matchedSkills = userSkills.filter(skill =>
        jobDescription.includes(skill)
    );

    if (matchScore >= 80) {
        return `Excellent match! You have ${matchedSkills.length} relevant skills including ${matchedSkills.slice(0, 3).join(', ')}.`;
    } else if (matchScore >= 60) {
        return `Good match. Your skills in ${matchedSkills.slice(0, 2).join(' and ')} align well with this role.`;
    } else {
        return `Potential match. This role could help you grow in new areas.`;
    }
}

/**
 * Calculate overall match percentage
 */
function calculateOverallMatch(userSkills, requiredSkills) {
    if (requiredSkills.length === 0) return 0;

    const userSkillsLower = userSkills.map(s => s.toLowerCase());
    const matchCount = requiredSkills.filter(rs =>
        userSkillsLower.includes(rs.skill.toLowerCase())
    ).length;

    return Math.round((matchCount / Math.min(requiredSkills.length, 10)) * 100);
}

module.exports = jobController;