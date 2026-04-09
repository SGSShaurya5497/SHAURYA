"use client";
import { useState, useCallback } from "react";
import { apiClient } from "@/lib/api-client";
import { fileToBase64 } from "@/lib/utils";
import type { VisualizeResponse } from "@tessella/types";

export interface VisualizeState {
  status: "idle" | "loading" | "done" | "error";
  outputUrl: string | null;
  processingTimeMs: number | null;
  error: string | null;
}

export function useVisualizer() {
  const [state, setState] = useState<VisualizeState>({
    status: "idle",
    outputUrl: null,
    processingTimeMs: null,
    error: null,
  });

  const visualize = useCallback(
    async (roomFile: File, slabId: string, slabImageUrl: string) => {
      setState({ status: "loading", outputUrl: null, processingTimeMs: null, error: null });
      try {
        const roomImageBase64 = await fileToBase64(roomFile);
        const data = await apiClient.post<VisualizeResponse>("/api/visualize", {
          roomImageBase64,
          slabId,
          slabImageUrl,
        });
        setState({
          status: "done",
          outputUrl: data.outputImageUrl,
          processingTimeMs: data.processingTimeMs,
          error: null,
        });
      } catch (err: unknown) {
        setState({
          status: "error",
          outputUrl: null,
          processingTimeMs: null,
          error: err instanceof Error ? err.message : "Visualization failed",
        });
      }
    },
    []
  );

  const reset = useCallback(() => {
    setState({ status: "idle", outputUrl: null, processingTimeMs: null, error: null });
  }, []);

  return { ...state, visualize, reset };
}
