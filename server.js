import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url"; // Tambahan khusus ES6

// Ingat: Import file buatan sendiri WAJIB pakai akhiran .js di ES6!
import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Setup pengganti __dirname untuk mode ES6
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Agar file gambar di folder uploads bisa diakses melalui URL
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({
    message: "S1TI Library API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

// Connect ke MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on http://localhost:${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });