export function requireRole(requiredRole) {

    // Return actual middleware
    return function(req, res, next) {

        // Make sure authentication happened
        if (!req.user) {

            return res.status(401).json({

                success: false,

                message:
                    "Authentication required"
            });
        }


        // Check role
        if (
            req.user.role !== requiredRole
        ) {

            return res.status(403).json({

                success: false,

                message:
                    `${requiredRole} role required`
            });
        }


        // Authorized
        next();
    };
}