import { AppError } from "../errors/AppError.js";

export function notFound(req, res, next) {

    const error = new AppError(
        `Route not found: ${req.method} ${req.originalUrl}`,
        404
    );

    next(error);
}