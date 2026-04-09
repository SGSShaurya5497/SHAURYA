import { Request, Response, NextFunction } from "express";
import { prisma } from "../db/client";
import type { ApiError } from "@tessella/types";

// Extend Express Request so downstream handlers get type-safe access
declare global {
  namespace Express {
    interface Request {
      brand?: { brandId: string; apiKey: string };
    }
  }
}

export async function validateApiKey(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers.authorization ?? "";

  if (!authHeader.startsWith("Bearer ")) {
    const body: ApiError = {
      success: false,
      error: "Missing Authorization header. Expected: Bearer <apiKey>",
      code: 401,
    };
    res.status(401).json(body);
    return;
  }

  const key = authHeader.slice(7).trim();

  if (!key) {
    const body: ApiError = { success: false, error: "API key is empty", code: 401 };
    res.status(401).json(body);
    return;
  }

  // 1. Look up the key
  const keyRow = await prisma.apiKey.findUnique({
    where: { key },
    select: { key: true, brandId: true, usageCount: true, monthlyLimit: true },
  });

  if (!keyRow) {
    const body: ApiError = { success: false, error: "Invalid API key", code: 401 };
    res.status(401).json(body);
    return;
  }

  // 2. Check usage limit
  if (keyRow.usageCount >= keyRow.monthlyLimit) {
    const body: ApiError = {
      success: false,
      error: `Monthly limit of ${keyRow.monthlyLimit} requests reached. Upgrade your plan for more capacity.`,
      code: 429,
    };
    res.status(429).json(body);
    return;
  }

  // 3. Attach brand info to request
  req.brand = { brandId: keyRow.brandId, apiKey: key };

  // 4. Increment usage count (fire-and-forget — don't block the request)
  prisma.apiKey
    .updateMany({
      where: { key },
      data: {
        usageCount: { increment: 1 },
        lastUsed: new Date(),
      },
    })
    .catch((error) => {
      if (error instanceof Error) {
        console.error("[auth] Failed to increment usage_count:", error.message);
      }
    });

  next();
}
