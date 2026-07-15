"use client";

import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface SoftBlurInProps {
  blur?: number;
  className?: string;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
  speed?: number;
  text: string;
}

export function SoftBlurIn({
  text,
  blur = 12,
  fontSize = 72,
  color = "#171717",
  fontWeight = 600,
  speed = 1,
  className,
}: SoftBlurInProps) {
  const frame = useCurrentFrame() * speed;

  const chars = Array.from(text);
  const charDurationFrames = 27;
  const staggerFrames = 1;

  return (
    <div
      style={{
        alignItems: "center",
        background: "transparent",
        display: "flex",
        inset: 0,
        justifyContent: "center",
        position: "absolute",
      }}
    >
      <span
        className={className}
        style={{
          color,
          fontFamily: "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize,
          fontWeight,
          letterSpacing: "-0.05em",
        }}
      >
        {chars.map((char, i) => {
          const local = frame - i * staggerFrames;
          const easing = Easing.bezier(0.22, 1, 0.36, 1);
          const opacity = interpolate(local, [0, charDurationFrames], [0, 1], {
            easing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const y = interpolate(local, [0, charDurationFrames], [16, 0], {
            easing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const blurAmount = interpolate(local, [0, charDurationFrames], [blur, 0], {
            easing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <span
              key={i}
              style={{
                backfaceVisibility: "hidden",
                display: "inline-block",
                filter: `blur(${blurAmount}px)`,
                opacity,
                transform: `translateY(${y}px)`,
                transformOrigin: "50% 55%",
                whiteSpace: "pre",
              }}
            >
              {char}
            </span>
          );
        })}
      </span>
    </div>
  );
}
