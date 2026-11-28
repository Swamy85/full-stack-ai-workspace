import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";

import { fileURLToPath } from "node:url";

import {
    sendJSON,
    sendText
} from "./utils/response.js";

// Get current file and directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to jobs JSON
const jobsFilePath = path.join(
    __dirname,
    "data",
    "jobs.json"
);

// Read jobs from JSON
async function getJobs() {

    const data = await fs.readFile(
        jobsFilePath,
        "utf8"
    );

    return JSON.parse(data);
}

// Save jobs
async function saveJobs(jobs) {

    await fs.writeFile(
        jobsFilePath,
        JSON.stringify(jobs, null, 2),
        "utf8"
    );
}

// Create HTTP server
const server = http.createServer(
    async (request, response) => {

        try {

            // Create URL object
            const url = new URL(
                request.url,
                `http://${request.headers.host}`
            );

            const pathname = url.pathname;
            const method = request.method;

            // --------------------------------
            // GET /
            // --------------------------------
            if (
                method === "GET" &&
                pathname === "/"
            ) {

                sendJSON(
                    response,
                    200,
                    {
                        message: "Job Portal API is running"
                    }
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

                const jobs = await getJobs();

                sendJSON(
                    response,
                    200,
                    {
                        count: jobs.length,
                        jobs
                    }
                );

                return;
            }

            // --------------------------------
            // GET /jobs/:id
            // --------------------------------
            if (
                method === "GET" &&
                pathname.startsWith("/jobs/")
            ) {

                const id = Number(
                    pathname.split("/")[2]
                );

                const jobs = await getJobs();

                const job = jobs.find(
                    (job) => job.id === id
                );

                if (!job) {

                    sendJSON(
                        response,
                        404,
                        {
                            message: "Job not found"
                        }
                    );

                    return;
                }

                sendJSON(
                    response,
                    200,
                    job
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

                // Receive request body
                request.on(
                    "data",
                    (chunk) => {
                        body += chunk;
                    }
                );

                // Request body completed
                request.on(
                    "end",
                    async () => {

                        try {

                            const newJob =
                                JSON.parse(body);

                            const jobs =
                                await getJobs();

                            const newId =
                                jobs.length > 0
                                    ? Math.max(
                                        ...jobs.map(
                                            job => job.id
                                        )
                                      ) + 1
                                    : 1;

                            const job = {
                                id: newId,
                                ...newJob
                            };

                            jobs.push(job);

                            await saveJobs(jobs);

                            sendJSON(
                                response,
                                201,
                                {
                                    message:
                                        "Job created successfully",
                                    job
                                }
                            );

                        } catch (error) {

                            sendJSON(
                                response,
                                400,
                                {
                                    message:
                                        "Invalid JSON data"
                                }
                            );
                        }

                    }
                );

                return;
            }

            // --------------------------------
            // Route not found
            // --------------------------------

            sendJSON(
                response,
                404,
                {
                    message: "Route not found"
                }
            );

        } catch (error) {

            console.error(error);

            sendJSON(
                response,
                500,
                {
                    message:
                        "Internal server error"
                }
            );
        }

    }
);

// Start server
const PORT = 3000;

server.listen(
    PORT,
    () => {

        console.log(
            `Server running at http://localhost:${PORT}`
        );

    }
);

console.log(
    process.env.PORT
);