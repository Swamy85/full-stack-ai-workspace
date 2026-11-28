import crypto from "node:crypto";


export function requestId(req, res, next) {

    const id =
        crypto.randomUUID();


    // Attach ID to request
    req.requestId = id;


    // Also send it back in response header
    res.set(
        "X-Request-ID",
        id
    );


    next();
}