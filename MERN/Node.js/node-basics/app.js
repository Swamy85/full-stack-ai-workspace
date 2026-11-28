// Import Node's built-in File System module
const fs = require("fs");

console.log("1. Program started");

// Start asynchronous file reading
fs.readFile(
  "message.txt",
  "utf8",
  (error, data) => {

    if (error) {
      console.log(
        "File error:",
        error.message
      );

      return;
    }

    console.log(
      "4. File data:",
      data
    );
  }
);

// Start a timer
setTimeout(() => {
  console.log("3. Timer completed");
}, 0);

console.log("2. Program finished");