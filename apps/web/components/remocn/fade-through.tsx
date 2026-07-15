"use client";

import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface FadeThroughProps {
  className?: string;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
  fromText: string;
  speed?: number;
  toText: string;
}

export function FadeThrough({
  fromText,
  toText,
  fontSize = 72,
  color = "#171717",
  fontWeight = 600,
  speed = 1,
  className,
}: FadeThroughProps) {
  const frame = useCurrentFrame() * speed;

  const exitDur = 8;
  const enterDur = 13;
  const overlapF = 1;
  const microDelayF = 2;

  const exitTotal = exitDur;
  const newStart = Math.max(0, exitTotal - overlapF + microDelayF);

  const exitEasing = Easing.bezier(0.4, 0, 1, 1);
  const enterEasing = Easing.bezier(0.2, 0, 0, 1);

  const fromOpacity = interpolate(frame, [0, exitDur], [1, 0], {
    easing: exitEasing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fromY = interpolate(frame, [0, exitDur], [0, -4], {
    easing: exitEasing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const local = frame - newStart;
  const toOpacity = interpolate(local, [0, enterDur], [0, 1], {
    easing: enterEasing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toY = interpolate(local, [0, enterDur], [6, 0], {
    easing: enterEasing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const toScale = interpolate(local, [0, enterDur], [0.99, 1], {
    easing: enterEasing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blurVal = interpolate(local, [0, enterDur], [2, 0], {
    easing: enterEasing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const fontStack = "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";

  return (
    <div
      className={className}
      style={{
        background: "transparent",
        inset: 0,
        position: "absolute",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          inset: 0,
          justifyContent: "center",
          position: "absolute",
        }}
      >
        <span
          style={{
            color,
            display: "inline-block",
            fontFamily: fontStack,
            fontSize,
            fontWeight,
            letterSpacing: "-0.03em",
            opacity: fromOpacity,
            transform: `translateY(${fromY}px)`,
            transformOrigin: "50% 50%",
          }}
        >
          {fromText}
        </span>
      </div>

      <div
        style={{
          alignItems: "center",
          display: "flex",
          inset: 0,
          justifyContent: "center",
          position: "absolute",
        }}
      >
        <span
          style={{
            color,
            display: "inline-block",
            filter: `blur(${blurVal}px)`,
            fontFamily: fontStack,
            fontSize,
            fontWeight,
            letterSpacing: "-0.03em",
            opacity: toOpacity,
            transform: `translateY(${toY}px) scale(${toScale})`,
            transformOrigin: "50% 50%",
          }}
        >
          {toText}
        </span>
      </div>
    </div>
  );
}
