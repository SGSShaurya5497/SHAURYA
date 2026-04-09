"use client";
import useSWR from "swr";
import { fetcher, apiClient } from "@/lib/api-client";
import type { Slab } from "@tessella/types";

// ── Mock data for UI rendering without a live backend ─────────────────────────
export const MOCK_SLABS: Slab[] = [
  {
    id: "1", brandId: "b1", name: "Calacatta Gold", category: "marble",
    sku: "CAL-001", imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
    cloudinaryPublicId: "mock-1", active: true,
  },
  {
    id: "2", brandId: "b1", name: "Absolute Black", category: "granite",
    sku: "ABL-002", imageUrl: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=400",
    cloudinaryPublicId: "mock-2", active: true,
  },
  {
    id: "3", brandId: "b1", name: "Arctic White", category: "quartz",
    sku: "ARC-003", imageUrl: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400",
    cloudinaryPublicId: "mock-3", active: true,
  },
  {
    id: "4", brandId: "b1", name: "Travertine Classic", category: "tile",
    sku: "TRV-004", imageUrl: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=400",
    cloudinaryPublicId: "mock-4", active: true,
  },
];

interface CatalogData {
  data: Slab[];
  total: number;
  page: number;
  pageSize: number;
}

export function useCatalog(page = 1, pageSize = 24) {
  const { data, error, isLoading, mutate } = useSWR<CatalogData>(
    `/api/brands/me/slabs?page=${page}&pageSize=${pageSize}`,
    fetcher,
    {
      fallbackData: { data: MOCK_SLABS, total: MOCK_SLABS.length, page: 1, pageSize: 24 },
      shouldRetryOnError: false,
    }
  );

  const deleteSlab = async (id: string) => {
    // Optimistic remove
    if (data) {
      mutate(
        { ...data, data: data.data.filter((s) => s.id !== id) },
        { revalidate: false }
      );
    }
    await apiClient.delete(`/api/brands/me/slabs/${id}`).catch(() => null);
    mutate();
  };

  return {
    slabs: data?.data ?? MOCK_SLABS,
    total: data?.total ?? 0,
    isLoading,
    error,
    refresh: mutate,
    deleteSlab,
  };
}
