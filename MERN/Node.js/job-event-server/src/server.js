import http from "node:http";

import config from "./config/config.js";

import jobEvents from "./events/jobEvents.js";

import {
    getJobs,
    addJob
} from "./services/jobService.js";

// Create HTTP server
const server = http.createServer(
    async (request, response) => {

        try {

            const url = new URL(
                request.url,
                `http://${request.headers.host}`
            );

            const pathname =
                url.pathname;

            const method =
                request.method;

            // --------------------------------
            // GET /
            // --------------------------------

            if (
                method === "GET" &&
                pathname === "/"
            ) {

                response.statusCode = 200;

                response.setHeader(
                    "Content-Type",
                    "application/json"
                );

                response.end(
                    JSON.stringify({
                        message:
                            "Event-driven Job Portal API",
                        environment:
                            config.environment
                    })
                );

                return;
            }

            // --------------------------------
            // GET /jobs
            // --------------------------------

            if (
                method === "GET" &&
                pathname === "/jobs"
            ) {

                const jobs =
                    await getJobs();

                response.statusCode = 200;

                response.setHeader(
                    "Content-Type",
                    "application/json"
                );

                response.end(
                    JSON.stringify({
                        count: jobs.length,
                        jobs
                    })
                );

                return;
            }

            // --------------------------------
            // POST /jobs
            // --------------------------------

            if (
                method === "POST" &&
                pathname === "/jobs"
            ) {

                let body = "";

                request.on(
                    "data",
                    (chunk) => {

                        body += chunk;

                    }
                );

                request.on(
                    "end",
                    async () => {

                        try {

                            const jobData =
                                JSON.parse(body);

                            const job =
                                await addJob(
                                    jobData
                                );

                            // Trigger event
                            jobEvents.emit(
                                "jobCreated",
                                job
                            );

                            response.statusCode =
                                201;

                            response.setHeader(
                                "Content-Type",
                                "application/json"
                            );

                            response.end(
                                JSON.stringify({
                                    message:
                                        "Job created",
                                    job
                                })
                            );

                        } catch (error) {

                            console.error(
                                error
                            );

                            response.statusCode =
                                400;

                            response.end(
                                JSON.stringify({
                                    message:
                                        "Invalid job data"
                                })
                            );
                        }

                    }
                );

                return;
            }

            // --------------------------------
            // Route not found
            // --------------------------------

            response.statusCode = 404;

            response.setHeader(
                "Content-Type",
                "application/json"
            );

            response.end(
                JSON.stringify({
                    message:
                        "Route not found"
                })
            );

        } catch (error) {

            console.error(error);

            response.statusCode = 500;

            response.end(
                JSON.stringify({
                    message:
                        "Internal server error"
                })
            );
        }

    }
);

// Start server
server.listen(
    config.port,
    () => {

        console.log(
            `Server running at http://localhost:${config.port}`
        );

        console.log(
            `Environment: ${config.environment}`
        );

    }
);