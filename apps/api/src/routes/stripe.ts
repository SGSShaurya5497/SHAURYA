import { Router } from "express";
import { validateApiKey } from "../middleware/auth";
import { createCheckoutSession, createPortalSession } from "../services/stripe.service";
import type { ApiError } from "@tessella/types";
import { prisma } from "../db/client";

const router = Router();

// ── POST /api/stripe/checkout ──────────────────────────────────────────────────
// Creates a Stripe Checkout session and returns the redirect URL.
router.post("/checkout", validateApiKey, async (req, res, next) => {
  try {
    const { plan } = req.body as { plan?: "starter" | "growth" };

    if (!plan || !["starter", "growth"].includes(plan)) {
      const err: ApiError = { success: false, error: "plan must be 'starter' or 'growth'", code: 400 };
      res.status(400).json(err);
      return;
    }

    const brandId = req.brand!.brandId;

    // Fetch the brand's email
    const brand = await prisma.brand.findUnique({
      where: { id: brandId },
      select: { email: true },
    });

    if (!brand) {
      const err: ApiError = { success: false, error: "Brand not found", code: 404 };
      res.status(404).json(err);
      return;
    }

    const url = await createCheckoutSession(brandId, plan, brand.email);
    res.json({ url });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/stripe/portal ────────────────────────────────────────────────────
// Creates a Stripe Customer Portal session and returns the redirect URL.
router.post("/portal", validateApiKey, async (req, res, next) => {
  try {
    const brandId = req.brand!.brandId;

    const brand = await prisma.brand.findUnique({
      where: { id: brandId },
      select: { stripeCustomerId: true },
    });

    if (!brand?.stripeCustomerId) {
      const err: ApiError = {
        success: false,
        error: "No Stripe customer found. Please upgrade your plan first.",
        code: 404,
      };
      res.status(404).json(err);
      return;
    }

    const url = await createPortalSession(brand.stripeCustomerId);
    res.json({ url });
  } catch (err) {
    next(err);
  }
});

export default router;
