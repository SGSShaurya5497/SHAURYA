import { Router, Request, Response, NextFunction } from "express";
import { z } from "zod";
import { validateApiKey } from "../middleware/auth";
import { visualizeLimiter } from "../middleware/rateLimit";
import { visualizeRoom } from "../services/ai.service";
import { prisma } from "../db/client";
import type { VisualizeResponse, ApiError } from "@tessella/types";

const router = Router();

// ── Validation schema ─────────────────────────────────────────────────────────
const MAX_BASE64_BYTES = 5 * 1024 * 1024; // 5 MB decoded

const visualizeSchema = z.object({
  roomImageBase64: z
    .string()
    .min(1, "roomImageBase64 is required")
    .refine(
      (val) => Buffer.byteLength(val, "base64") <= MAX_BASE64_BYTES,
      "Room image must be ≤ 5 MB when decoded"
    ),
  slabImageUrl: z
    .string()
    .url("slabImageUrl must be a valid URL"),
  slabId: z
    .string()
    .uuid("slabId must be a valid UUID"),
});

// ── POST /api/visualize ────────────────────────────────────────────────────────
router.post(
  "/",
  visualizeLimiter,
  validateApiKey,
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const startTime = Date.now();

    // 1. Validate request body
    const parsed = visualizeSchema.safeParse(req.body);
    if (!parsed.success) {
      const err: ApiError = {
        success: false,
        error: parsed.error.errors.map((e) => e.message).join("; "),
        code: 400,
      };
      res.status(400).json(err);
      return;
    }

    const { roomImageBase64, slabImageUrl, slabId } = parsed.data;
    const brandId = req.brand!.brandId;

    // 2. Verify slab exists and belongs to this brand
    const slab = await prisma.slab.findFirst({
      where: { id: slabId, brandId },
      select: { id: true, name: true, active: true },
    });

    if (!slab) {
      const err: ApiError = {
        success: false,
        error: "Slab not found or does not belong to your brand",
        code: 404,
      };
      res.status(404).json(err);
      return;
    }

    if (!slab.active) {
      const err: ApiError = {
        success: false,
        error: "This slab is not active",
        code: 400,
      };
      res.status(400).json(err);
      return;
    }

    // 3. Run AI visualization
    let outputUrl: string;
    try {
      outputUrl = await visualizeRoom(roomImageBase64, slabImageUrl, slab.name);
    } catch (aiError: unknown) {
      const message = aiError instanceof Error ? aiError.message : "AI service error";
      const err: ApiError = { success: false, error: message, code: 502 };
      res.status(502).json(err);
      return;
    }

    const processingTimeMs = Date.now() - startTime;

    // 4. Persist result (non-blocking: log but don't fail response on save error)
    void prisma.visualization
      .create({
        data: {
          brandId,
          slabId,
          outputUrl,
          processingTimeMs,
        },
      })
      .catch((saveError: unknown) => {
        if (saveError instanceof Error) {
          console.error("[visualize] Failed to save result:", saveError.message);
        }
      });

    // 5. Return success response
    const response: VisualizeResponse = {
      success: true,
      outputImageUrl: outputUrl,
      processingTimeMs,
    };

    res.status(200).json(response);
  }
);

export default router;
