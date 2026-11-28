export function getJobs(req, res) {

    return res.status(200).json({

        success: true,

        requestId: req.requestId,

        data: [
            {
                id: 101,
                title: "Java Developer",
                location: "Hyderabad"
            },
            {
                id: 102,
                title: "MERN Developer",
                location: "Bangalore"
            }
        ]
    });
}


export function createJob(req, res) {

    return res.status(201).json({

        success: true,

        requestId: req.requestId,

        message:
            "Job created successfully",

        data: req.body
    });
}