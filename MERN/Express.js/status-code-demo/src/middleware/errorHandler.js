export function errorHandler(err, req, res, next) {

    console.error("ERROR:", err);


    const statusCode =
        err.statusCode || 500;


    const isProduction =
        process.env.NODE_ENV === "production";


    const message =
        isProduction && !err.isOperational
            ? "Internal Server Error"
            : err.message || "Something went wrong";


    if (res.headersSent) {

        return next(err);
    }


    res.status(statusCode).json({

        success: false,

        message,

        requestId: req.requestId,

        ...(isProduction
            ? {}
            : {
                stack: err.stack
            })
    });
}