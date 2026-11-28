// Send a JSON response
export function sendJSON(
    response,
    statusCode,
    data
) {
    response.statusCode = statusCode;

    response.setHeader(
        "Content-Type",
        "application/json"
    );

    response.end(
        JSON.stringify(data)
    );
}

// Send a plain text response
export function sendText(
    response,
    statusCode,
    message
) {
    response.statusCode = statusCode;

    response.setHeader(
        "Content-Type",
        "text/plain"
    );

    response.end(message);
}