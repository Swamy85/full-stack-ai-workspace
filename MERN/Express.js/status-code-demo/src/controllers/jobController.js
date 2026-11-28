import { jobs } from "../data/jobs.js";
import { AppError } from "../errors/AppError.js";


// ==========================================
// 200 OK
// ==========================================

export function getJobs(req, res) {

    res.status(200).json({

        success: true,

        message: "Jobs retrieved successfully",

        count: jobs.length,

        data: jobs
    });
}


// ==========================================
// 201 CREATED
// ==========================================

export function createJob(req, res) {

    const {
        title,
        company,
        location,
        category,
        salary
    } = req.body;


    // 400 Bad Request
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


    // 422 Unprocessable Content
    if (
        salary !== undefined &&
        Number(salary) < 0
    ) {

        throw new AppError(
            "Salary cannot be negative",
            422
        );
    }


    // 409 Conflict
    const duplicate =
        jobs.find(
            job =>
                job.title.toLowerCase() ===
                    title.toLowerCase() &&
                job.company.toLowerCase() ===
                    company.toLowerCase()
        );


    if (duplicate) {

        throw new AppError(
            "This job already exists",
            409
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
// 404 NOT FOUND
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
// 204 NO CONTENT
// ==========================================

export function deleteJob(req, res) {

    const id = Number(req.params.id);


    if (!Number.isInteger(id)) {

        throw new AppError(
            "Job ID must be a valid number",
            400
        );
    }


    const index =
        jobs.findIndex(
            job => job.id === id
        );


    if (index === -1) {

        throw new AppError(
            "Job not found",
            404
        );
    }


    jobs.splice(index, 1);


    // No response body
    res.status(204).end();
}


// ==========================================
// 401 UNAUTHORIZED
// ==========================================

export function protectedRoute(req, res) {

    const token =
        req.headers.authorization;


    if (!token) {

        throw new AppError(
            "Authentication required",
            401
        );
    }


    res.status(200).json({

        success: true,

        message:
            "Authenticated request"
    });
}


// ==========================================
// 403 FORBIDDEN
// ==========================================

export function employerOnly(req, res) {

    const role =
        req.headers["x-user-role"];


    if (role !== "employer") {

        throw new AppError(
            "You do not have permission to perform this action",
            403
        );
    }


    res.status(200).json({

        success: true,

        message:
            "Employer access granted"
    });
}


// ==========================================
// 429 TOO MANY REQUESTS
// ==========================================

export function rateLimitDemo(req, res) {

    throw new AppError(
        "Too many requests. Please try again later.",
        429
    );
}


// ==========================================
// 500 SERVER ERROR
// ==========================================

export function serverError(req, res) {

    // Unexpected error
    throw new Error(
        "Unexpected database/server failure"
    );
}