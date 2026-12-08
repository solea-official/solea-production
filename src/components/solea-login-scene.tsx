"use client";

/** Decorative login scene only. Authentication remains unchanged. */
export function SoleaLoginScene() {
  return (
    <div className="solea-lamp-scene" aria-hidden="true">
      <div className="solea-lamp-cord" />
      <div className="solea-lamp-shade" />
      <div className="solea-lamp-light" />

      <div className="solea-lamp-face">
        <span className="solea-face-eye left" />
        <span className="solea-face-eye right" />
        <span className="solea-face-smile" />
      </div>

      <div className="solea-lamp-floor-glow" />
    </div>
  );
}