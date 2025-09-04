import dotenv from "dotenv";
dotenv.config(); // Load env variables first

import express from "express";
import connectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/auth", userRoutes );

// Start server after DB connects
const startServer = async () => {
  try {
    await connectDb();
    app.listen(13000, () => {
      console.log("🚀 Server running on http://localhost:13000");
    });
  } catch (err) {
    console.error("❌ Failed to connect to the database", err);
    process.exit(1);
  }
};

startServer();
