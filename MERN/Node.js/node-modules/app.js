const os = require('os');

console.log('=== Operating System Details ===\n');

// Core OS Info
console.log(`Operating System:   ${os.type()}`);
console.log(`Platform:           ${os.platform()}`);
console.log(`Release Version:    ${os.release()}`);
console.log(`Architecture:       ${os.arch()}`);

// System Hardware Info
console.log(`CPU Architecture:   ${os.cpus()[0].model}`);
console.log(`Total CPU Cores:    ${os.cpus().length}`);

// Memory Info (Converted from Bytes to GB)
const totalMemoryGB = (os.totalmem() / (1024 ** 3)).toFixed(2);
const freeMemoryGB = (os.freemem() / (1024 ** 3)).toFixed(2);

console.log(`Total Memory (RAM): ${totalMemoryGB} GB`);
console.log(`Free Memory (RAM):  ${freeMemoryGB} GB`);

// User & Environment Info
console.log(`Home Directory:     ${os.homedir()}`);
console.log(`System Uptime:      ${(os.uptime() / 3600).toFixed(2)} hours`);