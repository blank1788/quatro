"use client";

import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export interface BlurOutUpProps {
  className?: string;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
  speed?: number;
  staggerDelay?: number;
  text: string;
}

export function BlurOutUp({
  text,
  staggerDelay = 1,
  fontSize = 72,
  color = "#171717",
  fontWeight = 600,
  speed = 1,
  className,
}: BlurOutUpProps) {
  const frame = useCurrentFrame() * speed;
  const { durationInFrames } = useVideoConfig();

  const words = text.split(" ");

  const enterDur = 17;
  const exitDur = 14;

  const enterEasing = Easing.bezier(0.22, 1, 0.36, 1);
  const exitEasing = Easing.bezier(0.64, 0, 0.78, 0);

  const enterEnd = enterDur + (words.length - 1) * staggerDelay;
  const exitStart = Math.max(enterEnd, durationInFrames - exitDur - (words.length - 1) * staggerDelay);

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
          letterSpacing: "-0.03em",
        }}
      >
        {words.map((word, i) => {
          const enterLocal = frame - i * staggerDelay;
          const exitLocal = frame - exitStart - i * staggerDelay;

          const enterP = interpolate(enterLocal, [0, enterDur], [0, 1], {
            easing: enterEasing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const exitP = interpolate(exitLocal, [0, exitDur], [0, 1], {
            easing: exitEasing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const opacity = enterP * (1 - exitP);

          const yEnter = interpolate(enterLocal, [0, enterDur], [10, 0], {
            easing: enterEasing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const yExit = interpolate(exitLocal, [0, exitDur], [0, -14], {
            easing: exitEasing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const y = yEnter + yExit;

          const blurEnter = interpolate(enterLocal, [0, enterDur], [6, 0], {
            easing: enterEasing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const blurExit = interpolate(exitLocal, [0, exitDur], [0, 8], {
            easing: exitEasing,
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const blur = blurEnter + blurExit;

          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                filter: `blur(${blur}px)`,
                marginRight: "0.25em",
                opacity,
                transform: `translateY(${y}px)`,
                transformOrigin: "50% 55%",
              }}
            >
              {word}
            </span>
          );
        })}
      </span>
    </div>
  );
}
