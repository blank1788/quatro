"use client";

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface HeroDeviceAssembleProps {
  accentColor?: string;
  assembleStart?: number;
  className?: string;
  device?: "laptop" | "phone";
  speed?: number;
}

const FONT_FAMILY = "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";

function MockUI({ accentColor }: { accentColor: string }) {
  return (
    <div
      style={{
        background: "#0b0b0f",
        color: "white",
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT_FAMILY,
        inset: 0,
        overflow: "hidden",
        position: "absolute",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          alignItems: "center",
          background: "#111118",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          gap: 8,
          height: "10%",
          padding: "0 16px",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.18)",
            borderRadius: "50%",
            height: 10,
            width: 10,
          }}
        />
        <div
          style={{
            background: "rgba(255,255,255,0.18)",
            borderRadius: "50%",
            height: 10,
            width: 10,
          }}
        />
        <div
          style={{
            background: "rgba(255,255,255,0.18)",
            borderRadius: "50%",
            height: 10,
            width: 10,
          }}
        />
      </div>
      <div style={{ display: "flex", flex: 1 }}>
        {/* Sidebar */}
        <div
          style={{
            background: "#0e0e14",
            borderRight: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            padding: 16,
            width: "22%",
          }}
        >
          <div
            style={{
              background: accentColor,
              borderRadius: 4,
              height: 12,
              opacity: 0.85,
              width: "70%",
            }}
          />
          <div
            style={{
              background: "rgba(255,255,255,0.1)",
              borderRadius: 4,
              height: 10,
              width: "85%",
            }}
          />
          <div
            style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: 4,
              height: 10,
              width: "60%",
            }}
          />
          <div
            style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: 4,
              height: 10,
              width: "75%",
            }}
          />
        </div>
        {/* Content */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "column",
            gap: 16,
            padding: 24,
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.85)",
              borderRadius: 4,
              height: 18,
              width: "40%",
            }}
          />
          <div
            style={{
              background: "rgba(255,255,255,0.18)",
              borderRadius: 4,
              height: 10,
              width: "65%",
            }}
          />
          <div
            style={{
              display: "grid",
              gap: 12,
              gridTemplateColumns: "1fr 1fr 1fr",
              marginTop: 12,
            }}
          >
            <div
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                height: 90,
              }}
            />
            <div
              style={{
                background: `linear-gradient(180deg, ${accentColor}33, ${accentColor}11)`,
                border: `1px solid ${accentColor}55`,
                borderRadius: 8,
                height: 90,
              }}
            />
            <div
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8,
                height: 90,
              }}
            />
          </div>
          <div
            style={{
              background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8,
              flex: 1,
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function HeroDeviceAssemble({
  assembleStart = 0,
  device = "laptop",
  accentColor = "#22c55e",
  speed = 1,
  className,
}: HeroDeviceAssembleProps) {
  const frame = useCurrentFrame() * speed;
  const { fps } = useVideoConfig();

  const assemble = spring({
    config: { damping: 12, mass: 1.4, stiffness: 90 },
    durationInFrames: 60,
    fps,
    frame: frame - assembleStart,
  });

  // Layer translateZ values from far -> 0
  const lidZ = interpolate(assemble, [0, 1], [1000, 0]);
  const baseZ = interpolate(assemble, [0, 1], [-800, 0]);
  const bezelZ = interpolate(assemble, [0, 1], [600, 0]);
  const screenZ = interpolate(assemble, [0, 1], [300, 0]);

  // Parent rotation easing to 0
  const rotX = interpolate(assemble, [0, 1], [-22, 0]);
  const rotY = interpolate(assemble, [0, 1], [28, 0]);

  // Layer opacity fade in slightly during assembly
  const layerOpacity = interpolate(assemble, [0, 0.4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Settle frame: after assemble ~ 0.95
  const settleFrame = assembleStart + 45;
  const screenWake = interpolate(frame, [settleFrame, settleFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shimmer sweep across screen (after wake)
  const shimmerProgress = interpolate(frame, [settleFrame + 6, settleFrame + 30], [-1, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isPhone = device === "phone";

  // Device dimensions
  const deviceW = isPhone ? 320 : 760;
  const deviceH = isPhone ? 640 : 470;
  const screenInset = isPhone ? 12 : 18;
  const bezelRadius = isPhone ? 36 : 14;

  return (
    <div
      className={className}
      style={{
        alignItems: "center",
        background: "transparent",
        display: "flex",
        fontFamily: FONT_FAMILY,
        inset: 0,
        justifyContent: "center",
        overflow: "hidden",
        perspective: 2000,
        position: "absolute",
      }}
    >
      <div
        style={{
          height: deviceH,
          position: "relative",
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          transformStyle: "preserve-3d",
          width: deviceW,
          willChange: "transform",
        }}
      >
        {/* Back lid (laptop only — for phone, acts as the back shell) */}
        <div
          style={{
            background: "linear-gradient(180deg, #1f2128 0%, #0e1014 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: bezelRadius + 4,
            boxShadow: "0 60px 120px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
            inset: 0,
            opacity: layerOpacity,
            position: "absolute",
            transform: `translateZ(${lidZ - 8}px)`,
          }}
        />

        {/* Keyboard / chassis base — laptop only */}
        {!isPhone && (
          <div
            style={{
              background: "linear-gradient(180deg, #2a2d36 0%, #14161c 100%)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "0 0 12px 12px",
              bottom: -28,
              boxShadow: "0 30px 60px rgba(0,0,0,0.6)",
              height: 28,
              left: -40,
              opacity: layerOpacity,
              position: "absolute",
              right: -40,
              transform: `translateZ(${baseZ}px) rotateX(78deg)`,
              transformOrigin: "top center",
            }}
          />
        )}

        {/* Bezel frame */}
        <div
          style={{
            background: "#0a0a0d",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: bezelRadius,
            boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.04), 0 20px 60px rgba(0,0,0,0.5)",
            inset: 0,
            opacity: layerOpacity,
            position: "absolute",
            transform: `translateZ(${bezelZ}px)`,
          }}
        />

        {/* UI screen */}
        <div
          style={{
            background: "black",
            borderRadius: bezelRadius - 6,
            inset: screenInset,
            opacity: layerOpacity,
            overflow: "hidden",
            position: "absolute",
            transform: `translateZ(${screenZ}px)`,
          }}
        >
          {/* Black panel during flight */}
          <div
            style={{
              background: "#000",
              inset: 0,
              opacity: 1 - screenWake,
              position: "absolute",
            }}
          />
          {/* UI fades in */}
          <div style={{ inset: 0, opacity: screenWake, position: "absolute" }}>
            <MockUI accentColor={accentColor} />
          </div>
          {/* Shimmer sweep */}
          <div
            style={{
              background: "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
              inset: 0,
              mixBlendMode: "screen",
              pointerEvents: "none",
              position: "absolute",
              transform: `translateX(${shimmerProgress * 100}%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
