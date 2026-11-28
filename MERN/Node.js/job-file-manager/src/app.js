import {
    getJobs,
    getJobById,
    addJob
} from "./services/jobService.js";

async function main() {

    console.log("===== JOB PORTAL =====");

    // Get all jobs
    const jobs = await getJobs();

    console.log("\nAll Jobs:");

    jobs.forEach((job) => {
        console.log(
            `${job.id}. ${job.title} - ${job.company}`
        );
    });

    // Find a specific job
    const selectedJob = await getJobById(2);

    console.log("\nSelected Job:");

    console.log(selectedJob);

    // Add a new job
    const newJob = await addJob({
        title: "Frontend Developer",
        company: "Accenture",
        location: "Hyderabad",
        salary: "5.5 LPA"
    });

    console.log("\nNew Job Added:");

    console.log(newJob);

    // Read jobs again
    const updatedJobs = await getJobs();

    console.log(
        `\nTotal Jobs: ${updatedJobs.length}`
    );
}

main().catch((error) => {

    console.error(
        "Application failed:",
        error
    );

});