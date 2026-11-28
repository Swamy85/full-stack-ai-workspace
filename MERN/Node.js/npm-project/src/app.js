const express = require("express");

const app = express();

const PORT = 3000;

// Basic route
app.get("/", (request, response) => {
  response.send("Job Portal API is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(
    `Server running at http://localhost:${PORT}`
  );
});