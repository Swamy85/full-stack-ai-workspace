import {
    getJobs,
    createJob
} from "../services/jobService.js";

// GET /jobs
export async function getAllJobs(
    req,
    res
) {

    const jobs = await getJobs();

    res.status(200).json({
        count: jobs.length,
        jobs
    });
}

// POST /jobs
export async function addJob(
    req,
    res
) {

    const job = await createJob(
        req.body
    );

    res.status(201).json({
        message:
            "Job created successfully",
        job
    });
}