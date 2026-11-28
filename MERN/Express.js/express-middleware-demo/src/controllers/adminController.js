export function getAdminDashboard(req, res) {

    return res.status(200).json({

        success: true,

        requestId: req.requestId,

        message:
            "Welcome to the admin dashboard"
    });
}