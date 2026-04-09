import { Router } from "express";
import express from "express";
import { handleWebhookEvent } from "../services/stripe.service";
import type { ApiError } from "@tessella/types";

const router = Router();

/**
 * POST /api/webhooks/stripe
 *
 * IMPORTANT: this route uses express.raw() — NOT the global JSON parser.
 * Stripe requires the raw request body to verify the webhook signature.
 */
router.post(
  "/stripe",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];

    if (!sig || typeof sig !== "string") {
      const err: ApiError = {
        success: false,
        error: "Missing stripe-signature header",
        code: 400,
      };
      res.status(400).json(err);
      return;
    }

    try {
      await handleWebhookEvent(req.body as Buffer, sig);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[Webhook] Error:", message);
      const apiError: ApiError = { success: false, error: message, code: 400 };
      res.status(400).json(apiError);
      return;
    }

    // Stripe expects a fast 200 — acknowledge immediately
    res.status(200).json({ received: true });
  }
);

export default router;
