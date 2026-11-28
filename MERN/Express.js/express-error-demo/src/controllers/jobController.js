import { jobs } from "../data/jobs.js";
import { AppError } from "../errors/AppError.js";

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

    // Route parameters are strings.
    const id = Number(req.params.id);

    // Validate the ID
    if (!Number.isInteger(id)) {

        throw new AppError(
            "Job ID must be a valid number",
            400
        );
    }

    // Search for the job
    const job = jobs.find(job => job.id === id);

    // Job doesn't exist
    if (!job) {

        throw new AppError(
            "Job not found",
            404
        );
    }

    res.status(200).json({
        success: true,
        data: job
    });
}


// POST /jobs
export function createJob(req, res) {

    const {
        title,
        company,
        location,
        salary
    } = req.body;

    // Validate required fields
    if (!title || !company || !location) {

        throw new AppError(
            "Title, company and location are required",
            400
        );
    }

    const newJob = {
        id: jobs.length + 101,
        title,
        company,
        location,
        salary: salary || 0
    };

    jobs.push(newJob);

    res.status(201).json({
        success: true,
        message: "Job created successfully",
        data: newJob
    });
}


// GET /jobs/error
export function testError(req, res) {

    // Simulate an unexpected programming/server error
    throw new Error("Unexpected server failure");
}