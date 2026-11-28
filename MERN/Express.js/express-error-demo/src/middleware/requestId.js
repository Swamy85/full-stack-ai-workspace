import crypto from "node:crypto";

export function requestId(req, res, next) {

    // Generate a unique ID for this request
    const id = crypto.randomUUID();

    // Store it on the request object
    req.requestId = id;

    // Send it back to the client
    res.setHeader("X-Request-ID", id);

    next();
}