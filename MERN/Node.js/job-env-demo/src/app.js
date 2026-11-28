import http from "node:http";

import config from "./config/config.js";

// Create HTTP server
const server = http.createServer(
    (request, response) => {

        response.setHeader(
            "Content-Type",
            "application/json"
        );

        response.end(
            JSON.stringify({
                message: "Job Portal API is running",
                environment: config.nodeEnv,
                debug: config.debug
            })
        );
    }
);

// Start server
server.listen(
    config.port,
    () => {

        console.log(
            `${config.appName} running on port ${config.port}`
        );

        console.log(
            `Environment: ${config.nodeEnv}`
        );

        console.log(
            `Debug Mode: ${config.debug}`
        );
    }
);