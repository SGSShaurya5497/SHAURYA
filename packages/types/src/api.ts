// ─── API Request / Response Types ─────────────────────────────────────────────

export interface VisualizeRequest {
  roomImageBase64: string;
  slabId: string;
  slabImageUrl: string;
}

export interface VisualizeResponse {
  success: boolean;
  outputImageUrl: string;
  processingTimeMs: number;
}

export interface ApiError {
  success: false;
  error: string;
  code: number;
}

export interface CatalogUploadRequest {
  name: string;
  category: "marble" | "granite" | "tile" | "quartz";
  sku: string;
  imageBase64: string;
}
