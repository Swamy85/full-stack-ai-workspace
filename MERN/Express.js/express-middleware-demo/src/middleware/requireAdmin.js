export function requireAdmin(req, res, next) {

    // For learning purposes,
    // read role from request header.
    const role = req.headers["x-user-role"];


    if (role !== "admin") {

        return res.status(403).json({

            success: false,

            message:
                "Admin access required"
        });
    }


    next();
}