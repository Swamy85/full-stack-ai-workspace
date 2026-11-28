export class AppError extends Error {

    constructor(message, statusCode = 500) {

        super(message);

        this.statusCode = statusCode;

        // Expected application error
        this.isOperational = true;

        this.name = "AppError";

        Error.captureStackTrace(
            this,
            this.constructor
        );
    }
}