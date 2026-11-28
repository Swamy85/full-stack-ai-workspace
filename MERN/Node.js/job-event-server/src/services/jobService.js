import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve current file path
const __filename =
    fileURLToPath(import.meta.url);

const __dirname =
    path.dirname(__filename);

// Location of jobs.json
const jobsFilePath = path.join(
    __dirname,
    "../data/jobs.json"
);

// Get all jobs
export async function getJobs() {

    const data = await fs.readFile(
        jobsFilePath,
        "utf8"
    );

    return JSON.parse(data);
}

// Add a job
export async function addJob(jobData) {

    const jobs = await getJobs();

    const newId =
        jobs.length > 0
            ? Math.max(
                ...jobs.map(
                    job => job.id
                )
              ) + 1
            : 1;

    const newJob = {
        id: newId,
        ...jobData
    };

    jobs.push(newJob);

    await fs.writeFile(
        jobsFilePath,
        JSON.stringify(
            jobs,
            null,
            2
        ),
        "utf8"
    );

    return newJob;
}