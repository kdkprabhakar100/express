import { Router } from "express";
import {
  createPlayerStats,
  deletePlayerStatsById,
  getAllPlayerStats,
  getPlayerStatsById,
  updatePlayerStatsById,
} from "../controllers/playerStats.controller";
import { validateRequest } from "../middlewares/validateRequest.middleware";
import {
  createPlayerStatsSchema,
  updatePlayerStatsSchema,
} from "../validations/playerStats.validation";

const playerStatsRoutes = Router();

playerStatsRoutes.post(
  "/",
  validateRequest(createPlayerStatsSchema),
  createPlayerStats
);
playerStatsRoutes.get("/", getAllPlayerStats);
playerStatsRoutes.get("/:id", getPlayerStatsById);
playerStatsRoutes.put(
  "/:id",
  validateRequest(updatePlayerStatsSchema),
  updatePlayerStatsById
);
playerStatsRoutes.delete("/:id", deletePlayerStatsById);

export default playerStatsRoutes;
