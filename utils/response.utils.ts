import { Response } from "express";

export const sendSuccess = (
  res: Response,
  statusCode: number,
  message: string,
  data: unknown = null
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  error: unknown,
  validationErrors?: Array<{ path: string; message: string }>
) => {
  return res.status(statusCode).json({
    success: false,
    message, // generalized for frontend
    error, // detailed
    ...(validationErrors ? { validationErrors } : {}),
  });
};
