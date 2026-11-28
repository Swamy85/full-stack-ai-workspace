import app from "./app.js";

import config from "./config/config.js";


const server = app.listen(
    config.port,
    config.host,
    () => {

        console.log(
            `Server running at http://${config.host}:${config.port}`
        );

        console.log(
            `Environment: ${config.environment}`
        );
    }
);


// Server error handling
server.on("error", (error) => {

    if (error.code === "EADDRINUSE") {

        console.error(
            `Port ${config.port} is already in use.`
        );

        process.exit(1);
    }


    console.error(
        "Server error:",
        error
    );

    process.exit(1);
});


// Graceful shutdown
function shutdown(signal) {

    console.log(
        `${signal} received. Shutting down...`
    );


    server.close(() => {

        console.log(
            "HTTP server closed."
        );

        process.exit(0);
    });
}


process.on("SIGINT", () => {
    shutdown("SIGINT");
});


process.on("SIGTERM", () => {
    shutdown("SIGTERM");
});