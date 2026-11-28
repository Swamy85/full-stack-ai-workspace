// Get users
export function getUsers(req, res) {
    res.status(200).json({
        success: true,
        data: [
            {
                id: 1,
                name: "Swamy",
                role: "Job Seeker"
            },
            {
                id: 2,
                name: "Admin",
                role: "Employer"
            }
        ]
    });
}


// Create user
export function createUser(req, res) {
    res.status(201).json({
        success: true,
        message: "User created successfully"
    });
}