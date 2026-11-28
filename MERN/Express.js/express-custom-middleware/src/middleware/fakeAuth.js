import users from "../data/users.js";


export function fakeAuth(req, res, next) {

    // Read user ID from custom header
    const userId = Number(
        req.headers["x-user-id"]
    );


    // No user ID
    if (!userId) {

        return res.status(401).json({

            success: false,

            message:
                "Authentication required"
        });
    }


    // Find user
    const user = users.find(
        (user) => user.id === userId
    );


    // User doesn't exist
    if (!user) {

        return res.status(401).json({

            success: false,

            message:
                "Invalid user"
        });
    }


    // Attach user to request
    req.user = user;


    next();
}