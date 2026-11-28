export function validateJob(req, res, next) {

    const {
        title,
        company,
        location
    } = req.body;


    // Check required fields
    if (
        !title ||
        !company ||
        !location
    ) {

        return res.status(400).json({

            success: false,

            message:
                "title, company and location are required"
        });
    }


    // Continue
    next();
}