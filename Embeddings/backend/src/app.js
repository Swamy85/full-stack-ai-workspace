import express from "express";
import cors from "cors";

import searchRoutes from "./routes/search.routes.js";
import embeddingRoutes from "./routes/embedding.routes.js";
import pgvectorRoutes from "./routes/pgvector.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/pgvector/documents", pgvectorRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/embeddings", embeddingRoutes);

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Vector AI backend is Running"
    });
});

export default app;