const express = require('express');
const router = express.Router();
const adzunaService = require('../services/adzunaService');

// Simple test endpoint - no database needed
router.post('/search', async (req, res) => {
    try {
        const { what, where, resultsPerPage, page, salaryMin, salaryMax } = req.body;

        console.log('Received search request:', { what, where });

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
            // Remove sortBy completely
            salaryMin,
            salaryMax
        });

        console.log('Adzuna results:', results.success ? 'SUCCESS' : 'FAILED');

        res.status(200).json(results);
    } catch (error) {
        console.error('Job search error:', error);
        res.status(500).json({
            success: false,
            message: 'Error searching for jobs',
            error: error.message
        });
    }
});

module.exports = router;