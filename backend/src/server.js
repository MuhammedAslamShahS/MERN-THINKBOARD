import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimit from "./middleware/rateLimiter.js";

dotenv.config();
connectDB();

console.log(process.env.MONGODB_URI);

const app = express();
const PORT = process.env.PORT || 5001;

const __dirname = path.resolve();

if (process.env.NODE_ENV !== "production") {
    app.use(
        cors({
            origin: "http://localhost:5173",
        }),
    );
}

// Middleware to parse JSON bodies
app.use(express.json());
app.use(rateLimit); // Apply rate limiting to all routes

app.use("/api/notes", notesRoutes);

if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"));
    });
}

app.listen(PORT, () => {
    console.log(`Server is started on port: ${PORT}`);
});
