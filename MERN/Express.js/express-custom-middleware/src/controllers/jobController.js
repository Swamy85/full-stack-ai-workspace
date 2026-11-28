import jobs from "../data/jobs.js";


// Get all jobs
export function getJobs(req, res) {

    return res.status(200).json({

        success: true,

        requestId:
            req.requestId,

        data: jobs
    });
}


// Create job
export function createJob(req, res) {

    const newJob = {

        id:
            jobs.length > 0
                ? jobs[jobs.length - 1].id + 1
                : 101,

        title: req.body.title,

        company: req.body.company,

        location: req.body.location,

        createdBy: req.user.id
    };


    jobs.push(newJob);


    return res.status(201).json({

        success: true,

        requestId:
            req.requestId,

        message:
            "Job created successfully",

        data: newJob
    });
}


// Update job
export function updateJob(req, res) {

    const job = req.job;


    // Update values
    job.title =
        req.body.title || job.title;

    job.company =
        req.body.company || job.company;

    job.location =
        req.body.location || job.location;


    return res.status(200).json({

        success: true,

        requestId:
            req.requestId,

        message:
            "Job updated successfully",

        data: job
    });
}