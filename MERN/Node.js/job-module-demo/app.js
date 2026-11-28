const config = require("./config/config");

const {
  getAllJobs,
  getJobById,
  getFormattedJobs
} = require("./services/jobService");

console.log(
  `${config.appName} started`
);

console.log(
  "Environment:",
  config.environment
);

console.log("\nAll Jobs:");

console.log(
  getAllJobs()
);

console.log("\nJob with ID 2:");

console.log(
  getJobById(2)
);

console.log("\nFormatted Jobs:");

console.log(
  getFormattedJobs()
);