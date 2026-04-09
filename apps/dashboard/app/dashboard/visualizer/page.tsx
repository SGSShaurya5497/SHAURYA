"use client";
import RoomVisualizer from "@/components/visualizer/RoomVisualizer";

export default function VisualizerPage() {
  return (
    <div style={{ padding: "32px 32px", height: "100%", overflowY: "auto" }}>
      <div className="animate-fade-up" style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#fff" }}>
          Visualizer
        </h1>
        <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
          Upload a room photo, pick a slab, and see it rendered in seconds.
        </p>
      </div>
      
      <div className="animate-fade-up delay-1">
        <RoomVisualizer />
      </div>
    </div>
  );
}
