import { z } from "zod";

export const createPlayerStatsSchema = z.object({
  playerName: z.string().min(1, "playerName is required"),
  team: z.string().min(1, "team is required"),
  position: z.string().min(1, "position is required"),
  matches: z.number().int().min(0, "matches must be >= 0"),
  goals: z.number().int().min(0, "goals must be >= 0"),
  assists: z.number().int().min(0, "assists must be >= 0"),
});

export const updatePlayerStatsSchema = createPlayerStatsSchema.partial();
