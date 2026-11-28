import express from "express";
import cors from "cors";

import jobRoutes from "./routes/jobRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();


// Middleware
app.use(cors());

app.use(express.json());


// Home route
app.get("/", (req, res) => {

  res.json({
    success: true,
    message: "Mongoose Validation API is running 🚀"
  });

});


// Job routes
app.use("/api/jobs", jobRoutes);


// 404
app.use((req, res) => {

  res.status(404).json({
    success: false,
    message: "Route not found"
  });

});


// Error handler
app.use(errorHandler);


export default app;