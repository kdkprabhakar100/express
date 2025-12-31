import { Schema, model } from "mongoose";

export interface PlayerStats {
  playerName: string;
  team: string;
  position: string;
  matches: number;
  goals: number;
  assists: number;
}

const playerStatsSchema = new Schema<PlayerStats>(
  {
    playerName: { type: String, required: true, trim: true },
    team: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    matches: { type: Number, required: true, min: 0 },
    goals: { type: Number, required: true, min: 0 },
    assists: { type: Number, required: true, min: 0 },
  },
  { timestamps: true }
);

export const PlayerStatsModel = model<PlayerStats>(
  "PlayerStats",
  playerStatsSchema
);
