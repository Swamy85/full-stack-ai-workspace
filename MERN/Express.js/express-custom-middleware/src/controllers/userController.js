export function getProfile(req, res) {

    return res.status(200).json({

        success: true,

        requestId:
            req.requestId,

        data: req.user
    });
}