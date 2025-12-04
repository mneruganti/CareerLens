require('dotenv').config();
const axios = require('axios');

async function test() {
    try {
        const res = await axios.get(
            `https://api.adzuna.com/v1/api/jobs/gb/search/1`,
            {
                params: {
                    app_id: process.env.ADZUNA_APP_ID,
                    app_key: process.env.ADZUNA_APP_KEY,
                    what: 'data analyst',
                    where: 'London'
                }
            }
        );
        console.log(res.data);
    } catch (err) {
        console.error(err.response?.data || err.message);
    }
}

test();