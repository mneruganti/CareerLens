import React, { useEffect, useState } from "react";
import axios from "axios";
import "./JobList.css";

export default function JobList() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await axios.post("http://localhost:5001/api/jobs/search", {
                    what: "data analyst",
                    where: "",
                    resultsPerPage: 5
                });

                console.log("API Response:", response.data); // Debug log

                // The correct path is response.data.jobs (not results)
                if (response.data.success && response.data.jobs) {
                    setJobs(response.data.jobs);
                } else {
                    setError("No jobs found");
                }
            } catch (err) {
                console.error("Error fetching jobs:", err.response?.data || err.message);
                setError(err.response?.data?.error || err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    if (loading) return <p>Loading jobs...</p>;
    if (error) return <p>Error: {error}</p>;
    if (!jobs || jobs.length === 0) return <p>No jobs found</p>;

    return (
        <div className="job-list">
            <h2>Latest Job Postings</h2>
            {jobs.map((job) => (
                <div key={job.id} className="job-card">
                    <h3>{job.title}</h3>
                    <p><strong>Company:</strong> {job.company || "N/A"}</p>
                    <p><strong>Location:</strong> {job.location.city || "N/A"}</p>
                    <p><strong>Salary:</strong>
                        {job.salary.min && job.salary.max
                            ? `$${(job.salary.min/1000).toFixed(0)}K - $${(job.salary.max/1000).toFixed(0)}K`
                            : "Not specified"}
                    </p>
                    <p className="job-description">
                        {job.description.substring(0, 200)}...
                    </p>
                    <a href={job.url} target="_blank" rel="noopener noreferrer">
                        View Job
                    </a>
                </div>
            ))}
        </div>
    );
}