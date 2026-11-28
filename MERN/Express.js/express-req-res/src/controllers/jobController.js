import jobs from "../data/jobs.js";


// ----------------------------------
// GET /jobs
// ----------------------------------

export function getJobs(req, res) {

    // Read query parameter
    const search = req.query.search;


    let result = [...jobs];


    // Filter by search text
    if (search) {

        const searchText =
            search.toLowerCase();

        result = result.filter((job) =>
            job.title
                .toLowerCase()
                .includes(searchText)
        );
    }


    // Send response
    return res.status(200).json({

        success: true,

        count: result.length,

        data: result
    });
}


// ----------------------------------
// GET /jobs/:id
// ----------------------------------

export function getJobById(req, res) {

    // Read route parameter
    const id = Number(req.params.id);


    // Validate ID
    if (!Number.isInteger(id)) {

        return res.status(400).json({

            success: false,

            message: "Job ID must be a valid number"
        });
    }


    // Find job
    const job = jobs.find(
        (job) => job.id === id
    );


    // Job doesn't exist
    if (!job) {

        return res.status(404).json({

            success: false,

            message: "Job not found"
        });
    }


    // Send successful response
    return res.status(200).json({

        success: true,

        data: job
    });
}


// ----------------------------------
// POST /jobs
// ----------------------------------

export function createJob(req, res) {

    // Read request body
    const {
        title,
        company,
        location,
        salary
    } = req.body;


    // Validate required fields
    if (
        !title ||
        !company ||
        !location ||
        salary === undefined
    ) {

        return res.status(400).json({

            success: false,

            message:
                "title, company, location and salary are required"
        });
    }


    // Create new job
    const newJob = {

        id:
            jobs.length > 0
                ? jobs[jobs.length - 1].id + 1
                : 101,

        title,

        company,

        location,

        salary: Number(salary)
    };


    // Add to temporary array
    jobs.push(newJob);


    // Return created resource
    return res.status(201).json({

        success: true,

        message: "Job created successfully",

        data: newJob
    });
}