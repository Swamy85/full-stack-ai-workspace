import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Convert ESM's import.meta.url into normal file paths
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to jobs.json
const jobsFilePath = path.join(
    __dirname,
    "../data/jobs.json"
);

// Read all jobs
export async function getJobs() {

    const data = await fs.readFile(
        jobsFilePath,
        "utf8"
    );

    return JSON.parse(data);
}

// Find one job
export async function getJobById(id) {

    const jobs = await getJobs();

    return jobs.find(
        (job) => job.id === Number(id)
    );
}

// Add a new job
export async function addJob(jobData) {

    const jobs = await getJobs();

    // Generate a new ID
    const newId =
        jobs.length > 0
            ? Math.max(...jobs.map(job => job.id)) + 1
            : 1;

    const newJob = {
        id: newId,
        ...jobData
    };

    jobs.push(newJob);

    // Convert JavaScript array to JSON
    await fs.writeFile(
        jobsFilePath,
        JSON.stringify(jobs, null, 2),
        "utf8"
    );

    return newJob;
}