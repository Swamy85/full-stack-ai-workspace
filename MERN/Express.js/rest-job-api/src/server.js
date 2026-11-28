import app from "./app.js";

import { PORT } from "./config/config.js";


const server = app.listen(
    PORT,
    () => {

        console.log(
            `REST API running on http://localhost:${PORT}`
        );
    }
);


// ==========================================
// Server Error
// ==========================================

server.on("error", error => {

    if (error.code === "EADDRINUSE") {

        console.error(
            `Port ${PORT} is already in use.`
        );

        process.exit(1);
    }


    console.error(
        "Server error:",
        error
    );

    process.exit(1);
});


// ==========================================
// Graceful Shutdown
// ==========================================

function shutdown(signal) {

    console.log(
        `${signal} received.`
    );


    server.close(() => {

        console.log(
            "HTTP server closed."
        );

        process.exit(0);
    });
}


process.on(
    "SIGINT",
    () => shutdown("SIGINT")
);

process.on(
    "SIGTERM",
    () => shutdown("SIGTERM")
);
