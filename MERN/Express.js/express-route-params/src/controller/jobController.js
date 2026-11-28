import jobs from "../data/jobs.js";


// GET /jobs
export function getJobs(req, res) {

    res.status(200).json({
        success: true,
        count: jobs.length,
        data: jobs
    });
}


// GET /jobs/:id
export function getJobById(req, res) {

    // Get ID from URL
    const jobId = Number(req.params.id);


    // Validate ID
    if (Number.isNaN(jobId)) {

        return res.status(400).json({
            success: false,
            message: "Job ID must be a number"
        });
    }


    // Find job
    const job = jobs.find(
        (job) => job.id === jobId
    );


    // Job not found
    if (!job) {

        return res.status(404).json({
            success: false,
            message: "Job not found"
        });
    }


    // Return job
    res.status(200).json({
        success: true,
        data: job
    });
}