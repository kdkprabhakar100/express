import express from "express";
import playerStatsRoutes from "./routes/playerStats.routes";
import { errorHandler } from "./middlewares/errorHandler.middleware";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ success: true, message: "OK", data: null });
});

app.use("/api/player-stats", playerStatsRoutes);

// error handler last
app.use(errorHandler);

export default app;
