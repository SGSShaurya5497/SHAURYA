import rateLimit from "express-rate-limit";
import type { ApiError } from "@tessella/types";

function rateLimitError(message: string): ApiError {
  return { success: false, error: message, code: 429 };
}

/** General API rate limit — 100 requests per 15 minutes per IP */
export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json(rateLimitError("Too many requests. Please wait 15 minutes and try again."));
  },
});

/** Stricter limit for the AI visualize endpoint — 10 requests per hour per IP */
export const visualizeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json(
      rateLimitError("Visualization rate limit reached (10/hour). Upgrade your plan for higher limits.")
    );
  },
});
