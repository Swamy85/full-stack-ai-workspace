export function requestTimer(req, res, next) {

    const startTime = Date.now();


    // When the response finishes,
    // calculate total request time.
    res.on("finish", () => {

        const duration =
            Date.now() - startTime;

        console.log(
            `${req.method} ${req.originalUrl} - ${duration}ms`
        );
    });


    next();
}