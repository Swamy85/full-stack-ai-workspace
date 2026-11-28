import app from "./app.js";
import config from "./config/config.js";


// Start HTTP server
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


// Handle server-level errors
server.on("error", (error) => {

    // Port is already being used
    if (error.code === "EADDRINUSE") {

        console.error(
            `Port ${config.port} is already in use.`
        );

        process.exit(1);
    }


    // Handle other server errors
    console.error("Server error:", error);

    process.exit(1);
});


// Graceful shutdown function
function shutdown(signal) {

    console.log(
        `${signal} received. Shutting down...`
    );


    // Stop accepting new connections
    server.close((error) => {

        if (error) {

            console.error(
                "Shutdown error:",
                error
            );

            process.exit(1);
        }


        console.log(
            "HTTP server closed."
        );

        process.exit(0);
    });
}


// Handle Ctrl + C
process.on("SIGINT", () => {
    shutdown("SIGINT");
});


// Handle termination signal from
// Docker, Kubernetes, hosting platforms, etc.
process.on("SIGTERM", () => {
    shutdown("SIGTERM");
});