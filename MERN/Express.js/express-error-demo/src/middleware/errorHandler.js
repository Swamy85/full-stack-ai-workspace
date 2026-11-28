export function errorHandler(err, req, res, next) {

    // Log the complete error for the developer/server
    console.error("ERROR:", err);

    // Determine status code
    const statusCode = err.statusCode || 500;

    // Check whether application is running in production
    const isProduction = process.env.NODE_ENV === "production";

    // Operational errors are safe to expose.
    // Unexpected errors should be hidden in production.
    const message =
        isProduction && !err.isOperational
            ? "Internal Server Error"
            : err.message || "Something went wrong";

    // Prevent sending another response
    if (res.headersSent) {
        return next(err);
    }

    res.status(statusCode).json({
        success: false,
        message,
        requestId: req.requestId,

        // Show stack only during development
        ...(isProduction
            ? {}
            : {
                stack: err.stack
            })
    });
}