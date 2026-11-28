// Get applications
export function getApplications(req, res) {
    res.status(200).json({
        success: true,
        data: [
            {
                id: 1,
                jobId: 101,
                applicant: "Swamy",
                status: "Applied"
            },
            {
                id: 2,
                jobId: 102,
                applicant: "Rahul",
                status: "Interview"
            }
        ]
    });
}


// Create application
export function createApplication(req, res) {
    res.status(201).json({
        success: true,
        message: "Application submitted successfully"
    });
}