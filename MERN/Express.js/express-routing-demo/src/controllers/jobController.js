// Return all jobs
export function getJobs(req, res) {
    res.status(200).json({
        success: true,
        message: "Jobs retrieved successfully",
        data: [
            {
                id: 101,
                title: "Java Developer",
                company: "Tech Solutions",
                location: "Hyderabad"
            },
            {
                id: 102,
                title: "MERN Developer",
                company: "Web Labs",
                location: "Bangalore"
            }
        ]
    });
}


// Create a new job
export function createJob(req, res) {
    res.status(201).json({
        success: true,
        message: "Job created successfully"
    });
}