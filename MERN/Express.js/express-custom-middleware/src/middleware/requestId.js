import crypto from "node:crypto";


export function requestId(req, res, next) {

    const id = crypto.randomUUID();


    // Store ID on request
    req.requestId = id;


    // Send ID back in response header
    res.set(
        "X-Request-ID",
        id
    );


    next();
}