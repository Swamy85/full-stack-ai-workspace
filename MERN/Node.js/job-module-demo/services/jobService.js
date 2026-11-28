const jobs = require("../data/jobs");

const {
  formatJob
} = require("../utils/formatter");

// Return all jobs
function getAllJobs() {
  return jobs;
}

// Find one job by ID
function getJobById(id) {
  return jobs.find(
    (job) => job.id === Number(id)
  );
}

// Get formatted jobs
function getFormattedJobs() {
  return jobs.map(formatJob);
}

module.exports = {
  getAllJobs,
  getJobById,
  getFormattedJobs
};