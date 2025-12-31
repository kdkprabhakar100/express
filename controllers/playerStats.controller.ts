import { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import { PlayerStatsModel } from "../models/playerStats.model";
import { sendSuccess } from "../utils/response.utils";

export const createPlayerStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const created = await PlayerStatsModel.create(req.body);
    return sendSuccess(
      res,
      StatusCodes.CREATED,
      "Player stats created",
      created
    );
  } catch (e) {
    next(e);
  }
};

export const getAllPlayerStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const list = await PlayerStatsModel.find().sort({ createdAt: -1 });
    return sendSuccess(res, StatusCodes.OK, "Player stats fetched", list);
  } catch (e) {
    next(e);
  }
};

export const getPlayerStatsById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const item = await PlayerStatsModel.findById(req.params.id);
    if (!item)
      return sendSuccess(res, StatusCodes.OK, "Player stats not found", null);
    return sendSuccess(res, StatusCodes.OK, "Player stats fetched", item);
  } catch (e) {
    next(e);
  }
};

export const updatePlayerStatsById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const updated = await PlayerStatsModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated)
      return sendSuccess(res, StatusCodes.OK, "Player stats not found", null);
    return sendSuccess(res, StatusCodes.OK, "Player stats updated", updated);
  } catch (e) {
    next(e);
  }
};

export const deletePlayerStatsById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const deleted = await PlayerStatsModel.findByIdAndDelete(req.params.id);
    if (!deleted)
      return sendSuccess(res, StatusCodes.OK, "Player stats not found", null);
    return sendSuccess(res, StatusCodes.OK, "Player stats deleted", deleted);
  } catch (e) {
    next(e);
  }
};
