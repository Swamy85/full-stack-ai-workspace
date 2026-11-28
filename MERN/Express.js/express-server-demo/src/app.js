import express from "express";

const app=express();

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Express server is running"
    });
});


// Health-check route
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime()
    });
});


// Export Express application
export default app;