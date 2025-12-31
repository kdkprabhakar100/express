import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { ZodError } from "zod";
import { sendError } from "../utils/response.utils";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Zod validation errors
  if (err instanceof ZodError) {
    const validationErrors = err.issues.map((i) => ({
      path: i.path.join(".") || "body",
      message: i.message,
    }));

    return sendError(
      res,
      StatusCodes.BAD_REQUEST,
      "Validation errors",
      "Invalid request payload",
      validationErrors
    );
  }

  // General errors
  const message = err instanceof Error ? err.message : "Unexpected error";
  return sendError(
    res,
    StatusCodes.INTERNAL_SERVER_ERROR,
    "Error processing request",
    message
  );
};
