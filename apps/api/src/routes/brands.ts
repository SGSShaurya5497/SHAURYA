import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/client";
import { validateApiKey } from "../middleware/auth";
import { storageService } from "../services/storage.service";
import { CategoryType } from "@prisma/client";

const router = Router();

// ── GET /api/brands/me/slabs ──────────────────────────────────────────────────
router.get("/me/slabs", validateApiKey, async (req, res, next) => {
  try {
    const brandId = req.brand!.brandId;
    const page = parseInt((req.query.page as string) ?? "1", 10);
    const pageSize = parseInt((req.query.pageSize as string) ?? "24", 10);
    const skip = (page - 1) * pageSize;

    const [data, total] = await Promise.all([
      prisma.slab.findMany({
        where: { brandId },
        skip,
        take: pageSize,
        orderBy: { createdAt: "desc" },
      }),
      prisma.slab.count({ where: { brandId } }),
    ]);

    res.json({ data, total, page, pageSize });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/brands/me/slabs ─────────────────────────────────────────────────
const slabSchema = z.object({
  name: z.string().min(1),
  category: z.enum(["marble", "granite", "tile", "quartz"]),
  sku: z.string().min(1),
});

router.post(
  "/me/slabs",
  validateApiKey,
  async (req, res, next) => {
    try {
      const brandId = req.brand!.brandId;
      const body = slabSchema.parse(
        typeof req.body.meta === "string" ? JSON.parse(req.body.meta) : req.body
      );
      const imageBase64 =
        typeof req.body?.imageBase64 === "string"
          ? req.body.imageBase64.replace(/^data:[^;]+;base64,/, "")
          : "";

      if (!imageBase64) {
        res.status(400).json({ success: false, error: "imageBase64 is required", code: 400 });
        return;
      }

      const buffer = Buffer.from(imageBase64, "base64");

      if (!buffer.length) {
        res.status(400).json({ success: false, error: "Invalid imageBase64 payload", code: 400 });
        return;
      }

      const { imageUrl, cloudinaryPublicId } =
        await storageService.uploadSlabImage(buffer, brandId);

      const slab = await prisma.slab.create({
        data: {
          brandId,
          name: body.name,
          category: body.category as CategoryType,
          sku: body.sku,
          imageUrl,
          cloudinaryPublicId,
          active: true,
        },
      });

      res.status(201).json({ slab });
    } catch (err) {
      next(err);
    }
  }
);

// ── DELETE /api/brands/me/slabs/:id ──────────────────────────────────────────
router.delete("/me/slabs/:id", validateApiKey, async (req, res, next) => {
  try {
    const brandId = req.brand!.brandId;

    await prisma.slab.deleteMany({
      where: { id: req.params.id, brandId },
    });

    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// ── POST /api/brands/widget-event ────────────────────────────────────────────
// Called by the embeddable widget when the user opens the visualizer overlay.
router.post("/widget-event", async (req, res) => {
  const { brandId, event, timestamp } = req.body ?? {};

  if (!brandId || !event) {
    res.status(400).json({ success: false, error: "brandId and event are required", code: 400 });
    return;
  }

  // Fire-and-forget insert — we don't block the client on this
  void prisma.widgetEvent
    .create({
      data: {
        brandId,
        event,
        timestamp: timestamp ? new Date(timestamp) : new Date(),
      },
    })
    .catch(() => void 0);

  res.status(202).json({ success: true });
});

export default router;
