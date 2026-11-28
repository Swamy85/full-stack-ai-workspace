import jobs from "../data/jobs.js";


export function getJobs(req, res) {

    // Read query parameters
    const {
        search,
        location,
        role,
        category,
        sort
    } = req.query;


    // Start with all jobs
    let filteredJobs = [...jobs];


    // -----------------------------
    // Search
    // -----------------------------

    if (search) {

        const searchText = search.toLowerCase();

        filteredJobs = filteredJobs.filter((job) =>
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText)
        );
    }


    // -----------------------------
    // Location filter
    // -----------------------------

    if (location) {

        filteredJobs = filteredJobs.filter(
            (job) =>
                job.location.toLowerCase() ===
                location.toLowerCase()
        );
    }


    // -----------------------------
    // Role filter
    // -----------------------------

    if (role) {

        filteredJobs = filteredJobs.filter(
            (job) =>
                job.title.toLowerCase().includes(
                    role.toLowerCase()
                )
        );
    }


    // -----------------------------
    // Category filter
    // -----------------------------

    if (category) {

        filteredJobs = filteredJobs.filter(
            (job) =>
                job.category.toLowerCase() ===
                category.toLowerCase()
        );
    }


    // -----------------------------
    // Sorting
    // -----------------------------

    if (sort === "salary") {

        filteredJobs.sort(
            (a, b) => b.salary - a.salary
        );
    }


    if (sort === "salary_asc") {

        filteredJobs.sort(
            (a, b) => a.salary - b.salary
        );
    }


    // -----------------------------
    // Send response
    // -----------------------------

    res.status(200).json({

        success: true,

        count: filteredJobs.length,

        filters: {
            search: search || null,
            location: location || null,
            role: role || null,
            category: category || null,
            sort: sort || null
        },

        data: filteredJobs
    });
}