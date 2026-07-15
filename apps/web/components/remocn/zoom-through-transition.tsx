"use client";

import type { ReactNode } from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export interface ZoomThroughTransitionProps {
  background?: string;
  children?: ReactNode;
  className?: string;
  speed?: number;
  targetScale?: number;
  transformOrigin?: string;
}

const FONT_FAMILY = "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";

function DefaultContent() {
  return (
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(135deg, #0ea5e9 0%, #9333ea 100%)",
        borderRadius: 24,
        boxShadow: "0 20px 60px rgba(14,165,233,0.35)",
        color: "white",
        display: "flex",
        fontFamily: FONT_FAMILY,
        fontSize: 48,
        fontWeight: 700,
        height: 200,
        justifyContent: "center",
        letterSpacing: "-0.03em",
        width: 320,
      }}
    >
      Zoom
    </div>
  );
}

export function ZoomThroughTransition({
  children,
  targetScale = 20,
  transformOrigin = "center center",
  background = "white",
  speed = 1,
  className,
}: ZoomThroughTransitionProps) {
  const frame = useCurrentFrame() * speed;
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [1, targetScale], {
    easing: Easing.bezier(0.7, 0, 0.84, 0),
    extrapolateRight: "clamp",
  });

  const opacity = interpolate(frame, [0, durationInFrames * 0.7, durationInFrames], [1, 1, 0], {
    extrapolateRight: "clamp",
  });

  const content = children ?? <DefaultContent />;

  return (
    <div
      className={className}
      style={{
        alignItems: "center",
        background,
        display: "flex",
        inset: 0,
        justifyContent: "center",
        overflow: "hidden",
        position: "absolute",
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          transformOrigin,
          willChange: "transform, opacity",
        }}
      >
        {content}
      </div>
    </div>
  );
}
