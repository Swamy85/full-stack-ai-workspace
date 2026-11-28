import {
    getJobs,
    addJob,
    getFileInfo
} from "./services/jobService.js";

async function main() {

    console.log("===== JOB PORTAL FILE MANAGER =====");

    // Display path information
    const fileInfo = getFileInfo();

    console.log("\nFile Information:");
    console.log("------------------");

    console.log(
        "Full Path:",
        fileInfo.fullPath
    );

    console.log(
        "File Name:",
        fileInfo.fileName
    );

    console.log(
        "Directory:",
        fileInfo.directory
    );

    console.log(
        "Extension:",
        fileInfo.extension
    );

    console.log(
        "Absolute Path:",
        fileInfo.isAbsolute
    );

    // Read existing jobs
    const jobs = await getJobs();

    console.log("\nCurrent Jobs:");
    console.log("-------------");

    jobs.forEach((job) => {

        console.log(
            `${job.id}. ${job.title} - ${job.company}`
        );

    });

    // Add a new job
    const newJob = await addJob({
        title: "Backend Developer",
        company: "Accenture",
        location: "Hyderabad",
        salary: "6 LPA"
    });

    console.log("\nNew Job Added:");
    console.log(newJob);

    // Read updated data
    const updatedJobs = await getJobs();

    console.log(
        `\nTotal Jobs: ${updatedJobs.length}`
    );
}

// Start application
main().catch((error) => {

    console.error(
        "Application Error:",
        error
    );

});