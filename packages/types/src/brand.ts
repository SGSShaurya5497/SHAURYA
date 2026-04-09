// ─── Brand & Catalog Types ────────────────────────────────────────────────────

export interface Brand {
  id: string;
  name: string;
  email: string;
  plan: "starter" | "growth" | "enterprise";
  apiKey: string;
  createdAt: string;
}

export interface Slab {
  id: string;
  brandId: string;
  name: string;
  category: "marble" | "granite" | "tile" | "quartz";
  sku: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  active: boolean;
}

export interface ApiKey {
  key: string;
  brandId: string;
  usageCount: number;
  monthlyLimit: number;
  lastUsed: string | null;
}
