// Format a single job into readable text

function formatJob(job) {
    return `${job.title} | ${job.company} | ${job.location} | ${job.salary}`;
}

// Default export
export default formatJob;