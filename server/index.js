import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import redditRouter from "./routes/reddit.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: process.env.ALLOWED_ORIGIN || "http://localhost:5173" }));
app.use(express.json());
app.use("/api", rateLimit({ windowMs: 60000, max: 60 }));
app.use("/api", redditRouter);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
