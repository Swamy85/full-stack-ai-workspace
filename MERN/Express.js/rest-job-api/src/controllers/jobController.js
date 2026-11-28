import { jobs } from "../data/jobs.js";
import { AppError } from "../errors/AppError.js";


// ==========================================
// GET /api/v1/jobs
// ==========================================

export function getJobs(req, res) {

    let result = [...jobs];

    const {
        location,
        category,
        search,
        sort
    } = req.query;


    // --------------------------------------
    // Filter by location
    // --------------------------------------

    if (location) {

        result = result.filter(job =>
            job.location.toLowerCase() ===
            location.toLowerCase()
        );
    }


    // --------------------------------------
    // Filter by category
    // --------------------------------------

    if (category) {

        result = result.filter(job =>
            job.category.toLowerCase() ===
            category.toLowerCase()
        );
    }


    // --------------------------------------
    // Search
    // --------------------------------------

    if (search) {

        const searchText =
            search.toLowerCase();

        result = result.filter(job =>
            job.title.toLowerCase()
                .includes(searchText) ||

            job.company.toLowerCase()
                .includes(searchText) ||

            job.category.toLowerCase()
                .includes(searchText)
        );
    }


    // --------------------------------------
    // Sorting
    // --------------------------------------

    if (sort === "salary") {

        result.sort(
            (a, b) => b.salary - a.salary
        );
    }

    if (sort === "salary_asc") {

        result.sort(
            (a, b) => a.salary - b.salary
        );
    }


    res.status(200).json({
        success: true,
        count: result.length,
        data: result
    });
}


// ==========================================
// GET /api/v1/jobs/:id
// ==========================================

export function getJobById(req, res) {

    const id = Number(req.params.id);


    if (!Number.isInteger(id)) {

        throw new AppError(
            "Job ID must be a valid number",
            400
        );
    }


    const job = jobs.find(
        job => job.id === id
    );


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


// ==========================================
// POST /api/v1/jobs
// ==========================================

export function createJob(req, res) {

    const {
        title,
        company,
        location,
        category,
        salary
    } = req.body;


    // Validate required fields
    if (
        !title ||
        !company ||
        !location ||
        !category
    ) {

        throw new AppError(
            "Title, company, location and category are required",
            400
        );
    }


    // Validate salary
    if (
        salary !== undefined &&
        (!Number.isFinite(Number(salary)) ||
            Number(salary) < 0)
    ) {

        throw new AppError(
            "Salary must be a valid non-negative number",
            400
        );
    }


    const newJob = {

        id: jobs.length
            ? Math.max(...jobs.map(job => job.id)) + 1
            : 101,

        title,
        company,
        location,
        category,

        salary:
            salary === undefined
                ? 0
                : Number(salary)
    };


    jobs.push(newJob);


    res.status(201).json({

        success: true,

        message: "Job created successfully",

        data: newJob
    });
}


// ==========================================
// PATCH /api/v1/jobs/:id
// ==========================================

export function updateJob(req, res) {

    const id = Number(req.params.id);


    if (!Number.isInteger(id)) {

        throw new AppError(
            "Job ID must be a valid number",
            400
        );
    }


    const job = jobs.find(
        job => job.id === id
    );


    if (!job) {

        throw new AppError(
            "Job not found",
            404
        );
    }


    const {
        title,
        company,
        location,
        category,
        salary
    } = req.body;


    // Update only fields that were provided
    if (title !== undefined) {
        job.title = title;
    }

    if (company !== undefined) {
        job.company = company;
    }

    if (location !== undefined) {
        job.location = location;
    }

    if (category !== undefined) {
        job.category = category;
    }

    if (salary !== undefined) {

        if (
            !Number.isFinite(Number(salary)) ||
            Number(salary) < 0
        ) {

            throw new AppError(
                "Salary must be a valid non-negative number",
                400
            );
        }

        job.salary = Number(salary);
    }


    res.status(200).json({

        success: true,

        message: "Job updated successfully",

        data: job
    });
}


// ==========================================
// DELETE /api/v1/jobs/:id
// ==========================================

export function deleteJob(req, res) {

    const id = Number(req.params.id);


    if (!Number.isInteger(id)) {

        throw new AppError(
            "Job ID must be a valid number",
            400
        );
    }


    const index = jobs.findIndex(
        job => job.id === id
    );


    if (index === -1) {

        throw new AppError(
            "Job not found",
            404
        );
    }


    const deletedJob =
        jobs.splice(index, 1)[0];


    res.status(200).json({

        success: true,

        message: "Job deleted successfully",

        data: deletedJob
    });
}