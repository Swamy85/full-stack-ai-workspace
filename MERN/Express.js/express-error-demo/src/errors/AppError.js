export class AppError extends Error {

    constructor(message, statusCode = 500) {

        super(message);

        // HTTP status code
        this.statusCode = statusCode;

        // Marks this as an expected application error
        this.isOperational = true;

        // Keep the correct constructor reference
        this.name = "AppError";

        // Capture stack trace
        Error.captureStackTrace(this, this.constructor);
    }
}