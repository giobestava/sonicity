
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3310;

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

// Middleware
app.use(express.json());

// First route
app.get("/", (req, res) => {
  res.send("Welcome to SONICITY API!");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "SONICITY API is running!",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`SONICITY API running on http://localhost:${PORT}`);
});
