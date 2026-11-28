export class AppError extends Error {

    constructor(message, statusCode = 500) {

        super(message);

        this.statusCode = statusCode;

        // Used to distinguish expected errors
        // from unexpected server errors.
        this.isOperational = true;

        this.name = "AppError";

        Error.captureStackTrace(
            this,
            this.constructor
        );
    }
}