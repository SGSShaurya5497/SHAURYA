import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import morgan from "morgan";
import type { ApiError } from "@tessella/types";
import { generalLimiter } from "./middleware/rateLimit";

import visualizeRouter from "./routes/visualize";
import brandsRouter    from "./routes/brands";
import authRouter      from "./routes/auth";
import stripeRouter    from "./routes/stripe";
import webhooksRouter  from "./routes/webhooks";

const app = express();
const PORT = process.env.PORT ?? 4000;

// ── CORS ──────────────────────────────────────────────────────────────────────
const allowedOrigins = (
  process.env.ALLOWED_ORIGINS ?? "http://localhost:3000,http://localhost:3001"
)
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. curl, mobile apps)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: origin ${origin} not allowed`));
      }
    },
    credentials: true,
  })
);

// ── Logging ───────────────────────────────────────────────────────────────────
app.use(morgan("dev"));

// ── Raw body for Stripe webhooks (must come BEFORE express.json) ──────────────
app.use(
  "/api/webhooks",
  express.raw({ type: "application/json" }),
  webhooksRouter
);

// ── JSON body parser ──────────────────────────────────────────────────────────
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ── Global rate limiter (applied to all routes except webhooks) ───────────────
app.use(generalLimiter);

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api/visualize", visualizeRouter);
app.use("/api/brands",    brandsRouter);
app.use("/api/auth",      authRouter);
app.use("/api/stripe",    stripeRouter);

// ── Health check ──────────────────────────────────────────────────────────────
app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", ts: new Date().toISOString() });
});

// ── 404 catch-all ─────────────────────────────────────────────────────────────
app.use((_req: Request, res: Response) => {
  const body: ApiError = { success: false, error: "Route not found", code: 404 };
  res.status(404).json(body);
});

// ── Global error handler ──────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[Error]", err.message);

  const statusCode =
    err.message.startsWith("CORS") ? 403 :
    err.message.includes("not found") ? 404 :
    500;

  const body: ApiError = {
    success: false,
    error: err.message ?? "Internal server error",
    code: statusCode,
  };

  res.status(statusCode).json(body);
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Tessella API listening on http://localhost:${PORT}`);
});
