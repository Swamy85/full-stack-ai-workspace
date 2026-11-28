import jobs from "../data/jobs.js";


export function requireJobOwner(
    req,
    res,
    next
) {

    const jobId =
        Number(req.params.id);


    // Find job
    const job = jobs.find(
        (job) => job.id === jobId
    );


    // Job doesn't exist
    if (!job) {

        return res.status(404).json({

            success: false,

            message: "Job not found"
        });
    }


    // Check owner
    if (
        job.createdBy !== req.user.id
    ) {

        return res.status(403).json({

            success: false,

            message:
                "You are not allowed to modify this job"
        });
    }


    // Store job for controller
    req.job = job;


    next();
}