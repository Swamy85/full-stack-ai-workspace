// Import named export
import { jobs } from "./data/jobs.js";

// Import default export
import formatJob from "./utils/formatter.js";

// Import multiple named exports
import {
    calculateJobCount,
    calculateSalaryAverage
} from "./utils/math.js";

// Import Node's built-in OS module
import os from "node:os";

console.log("===== JOB PORTAL =====");

// Display all jobs
console.log("\nAvailable Jobs:\n");

jobs.forEach((job) => {
    console.log(formatJob(job));
});

// Display job count
const jobCount = calculateJobCount(jobs);

console.log(`\nTotal Jobs: ${jobCount}`);

// Calculate average salary
const salaryValues = [4.5, 6, 5];

const averageSalary = calculateSalaryAverage(salaryValues);

console.log(`Average Salary: ${averageSalary} LPA`);

// Display system information
console.log(`\nOperating System: ${os.platform()}`);
console.log(`CPU Architecture: ${os.arch()}`);