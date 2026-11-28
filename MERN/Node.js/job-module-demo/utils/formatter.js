// Format a job for display

function formatJob(job) {
  return `${job.title} at ${job.company} - ${job.location}`;
}

function formatJobCount(count) {
  return `${count} job(s) available`;
}

module.exports = {
  formatJob,
  formatJobCount
};