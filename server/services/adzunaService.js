const axios = require('axios');

class AdzunaService {
    constructor() {
        this.baseURL = 'https://api.adzuna.com/v1/api/jobs';
        this.appId = process.env.ADZUNA_APP_ID;
        this.appKey = process.env.ADZUNA_APP_KEY;
        this.country = 'us';

        console.log('🔑 Adzuna Credentials Check:');
        console.log('   App ID:', this.appId ? '✅ Loaded' : '❌ Missing');
        console.log('   App Key:', this.appKey ? '✅ Loaded' : '❌ Missing');
        console.log('   Country:', this.country);
    }

    async searchJobs(params) {
        try {
            const {
                what = '',
                where = '',
                resultsPerPage = 20,
                page = 1,
                salaryMin,
                salaryMax,
                fullTime,
                partTime,
                contract,
                maxDaysOld
            } = params;

            const queryParams = {
                app_id: this.appId,
                app_key: this.appKey,
                results_per_page: Math.min(resultsPerPage, 50)
            };

            if (what) queryParams.what = what;
            if (where) queryParams.where = where;
            if (salaryMin) queryParams.salary_min = salaryMin;
            if (salaryMax) queryParams.salary_max = salaryMax;
            if (fullTime) queryParams.full_time = fullTime;
            if (partTime) queryParams.part_time = partTime;
            if (contract) queryParams.contract = contract;
            if (maxDaysOld) queryParams.max_days_old = maxDaysOld;

            const url = `${this.baseURL}/${this.country}/search/${page}`;

            console.log('🔍 Request:', url);
            console.log('   Params:', queryParams);

            const response = await axios.get(url, { params: queryParams });

            console.log('✅ SUCCESS! Jobs:', response.data.results?.length);

            return {
                success: true,
                count: response.data.count,
                totalResults: response.data.count,
                currentPage: page,
                jobs: this.formatJobs(response.data.results),
                meanSalary: response.data.mean
            };
        } catch (error) {
            console.error('❌ Error:', error.message);
            return {
                success: false,
                error: error.message,
                jobs: []
            };
        }
    }

    formatJobs(jobs) {
        if (!jobs || jobs.length === 0) return [];
        return jobs.map(job => this.formatJob(job));
    }

    formatJob(job) {
        return {
            id: job.id,
            title: job.title,
            company: job.company?.display_name || 'Not specified',
            location: {
                city: job.location?.display_name || '',
                area: job.location?.area || [],
                coordinates: {
                    latitude: job.latitude,
                    longitude: job.longitude
                }
            },
            description: job.description,
            salary: {
                min: job.salary_min,
                max: job.salary_max,
                currency: 'USD',
                isPredicted: job.salary_is_predicted
            },
            category: job.category?.label || job.category?.tag || 'Not specified',
            contractType: job.contract_type || 'Not specified',
            contractTime: job.contract_time || 'Not specified',
            url: job.redirect_url,
            postedDate: job.created,
            adref: job.adref
        };
    }
}

module.exports = new AdzunaService();