
import express from "express";
import "dotenv/config";
import env from "./config/env.js";
import cors from "cors";

import schemeRoutes from "./routes/schemeRoutes.js";
import errorHandler from "./middleware/errorMiddleware.js";
const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

const PORT = 5000;

// Built-in middleware

// Request logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to SchemeSathi AI Backend!");
});

// Register scheme routes
app.use("/api/schemes", schemeRoutes);

// Start server
app.listen(env.PORT, () => {
  console.log(
    `Server running in ${env.NODE_ENV} mode on port ${env.PORT}`
  );
});


// Error handling middleware
app.use(errorHandler);
