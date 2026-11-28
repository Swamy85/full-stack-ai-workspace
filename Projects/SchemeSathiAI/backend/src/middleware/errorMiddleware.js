
const errorHandler = (err, req, res, next) => {

    // Log detailed error for developers
    console.error(err.stack || err);

    const statusCode = err.statusCode || 500;

    const isOperational = err.isOperational === true;

    res.status(statusCode).json({
        success: false,
        status: err.status || "error",
        message: isOperational
            ? err.message
            : "Internal Server Error"
    });

};

export default errorHandler;
