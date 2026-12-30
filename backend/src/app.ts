import cors from "cors";
import express from "express";

const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

// Routes
app.get("/", (_req, res) => {
  res.send("Welcome to SONICITY API!");
});

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "SONICITY API is running!",
  });
});

export default app;
