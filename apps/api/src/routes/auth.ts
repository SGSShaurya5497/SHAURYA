import { Router } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../db/client";
import type { ApiError } from "@tessella/types";

const router = Router();

const signupSchema = z.object({
  brandName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

// ── POST /api/auth/signup ─────────────────────────────────────────────────────
router.post("/signup", async (req, res, next) => {
  try {
    const body = signupSchema.parse(req.body);

    const existing = await prisma.brand.findUnique({
      where: { email: body.email },
      select: { id: true },
    });

    if (existing) {
      const err: ApiError = { success: false, error: "Email is already registered", code: 409 };
      res.status(409).json(err);
      return;
    }

    const passwordHash = await bcrypt.hash(body.password, 12);

    const apiKey = `tsl_${crypto.randomUUID().replace(/-/g, "")}`;

    const brand = await prisma.brand.create({
      data: {
        name: body.brandName,
        email: body.email,
        passwordHash,
        plan: "starter",
      },
      select: {
        id: true,
        name: true,
        email: true,
        plan: true,
      },
    });

    // Create default API key row for usage tracking
    await prisma.apiKey.create({
      data: {
        key: apiKey,
        brandId: brand.id,
        usageCount: 0,
        monthlyLimit: 50,
      },
    });

    res.status(201).json({ brand, apiKey });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/auth/login ──────────────────────────────────────────────────────
router.post("/login", async (req, res, next) => {
  try {
    const body = loginSchema.parse(req.body);

    const brand = await prisma.brand.findUnique({
      where: { email: body.email },
      include: {
        apiKeys: {
          orderBy: { createdAt: "asc" },
          take: 1,
        },
      },
    });

    if (!brand) {
      const err: ApiError = { success: false, error: "Invalid email or password", code: 401 };
      res.status(401).json(err);
      return;
    }

    const valid = await bcrypt.compare(body.password, brand.passwordHash);

    if (!valid) {
      const err: ApiError = { success: false, error: "Invalid email or password", code: 401 };
      res.status(401).json(err);
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;
    const jwtExpiresIn = (process.env.JWT_EXPIRES_IN ?? "7d") as jwt.SignOptions["expiresIn"];

    if (!jwtSecret) {
      const err: ApiError = { success: false, error: "JWT_SECRET is not configured", code: 500 };
      res.status(500).json(err);
      return;
    }

    const accessToken = jwt.sign({ sub: brand.id, email: brand.email }, jwtSecret, {
      expiresIn: jwtExpiresIn,
    });

    const firstKey = brand.apiKeys[0]?.key ?? "";

    res.json({
      accessToken,
      brand: {
        id: brand.id,
        name: brand.name,
        email: brand.email,
        plan: brand.plan,
        api_key: firstKey,
      },
      apiKey: firstKey,
    });
  } catch (err) {
    next(err);
  }
});

// ── HEAD /api/auth/validate-key ─────────────────────────────────────────────
// Used by the embeddable widget to verify key before rendering the button.
router.head("/validate-key", async (req, res) => {
  const auth = req.headers["authorization"] ?? "";
  const key = auth.replace(/^Bearer\s+/i, "").trim();

  if (!key) {
    res.status(401).end();
    return;
  }

  const data = await prisma.apiKey.findUnique({
    where: { key },
    select: { key: true },
  });

  if (!data) {
    res.status(401).end();
    return;
  }

  res.status(200).end();
});

export default router;
