import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Get the current file path in ESM
const __filename = fileURLToPath(import.meta.url);

// Get the current directory
const __dirname = path.dirname(__filename);

// Build the absolute path to jobs.json
const jobsFilePath = path.join(
    __dirname,
    "../data/jobs.json"
);

// Read jobs from JSON file
export async function getJobs() {

    const data = await fs.readFile(
        jobsFilePath,
        "utf8"
    );

    return JSON.parse(data);
}

// Add a new job
export async function addJob(jobData) {

    const jobs = await getJobs();

    const newId =
        jobs.length > 0
            ? Math.max(...jobs.map(job => job.id)) + 1
            : 1;

    const newJob = {
        id: newId,
        ...jobData
    };

    jobs.push(newJob);

    // Save updated jobs
    await fs.writeFile(
        jobsFilePath,
        JSON.stringify(jobs, null, 2),
        "utf8"
    );

    return newJob;
}

// Get file information
export function getFileInfo() {

    return {
        fullPath: jobsFilePath,
        fileName: path.basename(jobsFilePath),
        directory: path.dirname(jobsFilePath),
        extension: path.extname(jobsFilePath),
        isAbsolute: path.isAbsolute(jobsFilePath)
    };
}