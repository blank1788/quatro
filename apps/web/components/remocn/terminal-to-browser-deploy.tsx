"use client";

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface TerminalToBrowserDeployProps {
  accentColor?: string;
  className?: string;
  siteUrl?: string;
  speed?: number;
}

const FONT_FAMILY = "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";
const MONO_FAMILY = "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace";

interface Line {
  start: number;
  text: string;
  type: "command" | "step" | "success";
}

function MacDots({ size = 12 }: { size?: number }) {
  return (
    <div style={{ alignItems: "center", display: "flex", gap: 8 }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
        <div
          key={c}
          style={{
            background: c,
            borderRadius: "50%",
            height: size,
            opacity: 0.85,
            width: size,
          }}
        />
      ))}
    </div>
  );
}

export function TerminalToBrowserDeploy({
  siteUrl = "https://app.example.com",
  accentColor = "#22c55e",
  speed = 1,
  className,
}: TerminalToBrowserDeployProps) {
  const frame = useCurrentFrame() * speed;
  const { fps, durationInFrames } = useVideoConfig();

  const lines: Line[] = [
    { start: 10, text: "$ pnpm deploy", type: "command" },
    { start: 35, text: "→ Building project...", type: "step" },
    { start: 55, text: "→ Bundling assets...", type: "step" },
    { start: 75, text: "→ Optimizing images...", type: "step" },
    { start: 95, text: "→ Uploading...", type: "step" },
    { start: 120, text: `✓ Deployed to ${siteUrl}`, type: "success" },
  ];

  // typewriter for each line
  const renderedLines = lines.map((line) => {
    const elapsed = frame - line.start;
    const charsPerFrame = 1.6;
    const visibleChars = Math.max(0, Math.min(line.text.length, Math.floor(elapsed * charsPerFrame)));
    return {
      ...line,
      isVisible: elapsed >= 0,
      visible: line.text.slice(0, visibleChars),
    };
  });

  // Terminal collapse start (after deploy line is fully typed)
  const collapseStart = 155;
  const collapseProgress = interpolate(frame, [collapseStart, collapseStart + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const terminalScale = interpolate(collapseProgress, [0, 1], [1, 0.8]);
  const terminalBlur = interpolate(collapseProgress, [0, 1], [0, 10]);
  const terminalOpacity = interpolate(collapseProgress, [0, 1], [1, 0.35]);

  // Browser spring entry
  const browserSpring = spring({
    config: { damping: 14, mass: 1, stiffness: 110 },
    durationInFrames: 50,
    fps,
    frame: frame - collapseStart - 4,
  });
  const browserScale = browserSpring;
  const browserOpacity = interpolate(browserSpring, [0, 0.3, 1], [0, 1, 1], {
    extrapolateRight: "clamp",
  });

  // Cursor for typewriter effect on the active line
  let activeLine: (typeof renderedLines)[number] | undefined;
  for (let i = renderedLines.length - 1; i >= 0; i--) {
    const l = renderedLines[i];
    if (l.isVisible && l.visible.length < l.text.length) {
      activeLine = l;
      break;
    }
  }

  // approximate vertical position of URL line within terminal body
  // line height ~ 30, body padding-top 18, lines start at index 0..5
  const urlLineIndex = 5;
  const lineHeight = 30;
  const terminalBodyPaddingTop = 22;
  const urlLineCenterY = terminalBodyPaddingTop + urlLineIndex * lineHeight + 12;

  // Terminal box dimensions inside the 1280x720 frame
  const terminalWidth = 820;
  const terminalHeight = 360;
  const terminalLeft = (1280 - terminalWidth) / 2;
  const terminalTop = (720 - terminalHeight) / 2;
  const terminalHeaderHeight = 36;

  // The transform-origin for the browser window: the URL text inside the terminal body
  const originX = terminalLeft + 200;
  const originY = terminalTop + terminalHeaderHeight + urlLineCenterY;

  // Browser window dimensions
  const browserWidth = 980;
  const browserHeight = 560;

  return (
    <div
      className={className}
      style={{
        background: "#050505",
        fontFamily: FONT_FAMILY,
        inset: 0,
        overflow: "hidden",
        position: "absolute",
      }}
    >
      {/* subtle backdrop */}
      <div
        style={{
          background: "radial-gradient(ellipse at center, #0f172a 0%, #050505 70%)",
          inset: 0,
          position: "absolute",
        }}
      />

      {/* Terminal */}
      <div
        style={{
          background: "rgba(15,15,17,0.96)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 14,
          boxShadow: "0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
          filter: `blur(${terminalBlur}px)`,
          height: terminalHeight,
          left: terminalLeft,
          opacity: terminalOpacity,
          overflow: "hidden",
          position: "absolute",
          top: terminalTop,
          transform: `scale(${terminalScale})`,
          transformOrigin: "center center",
          width: terminalWidth,
          willChange: "transform, filter",
        }}
      >
        <div
          style={{
            alignItems: "center",
            background: "rgba(255,255,255,0.02)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            height: terminalHeaderHeight,
            paddingLeft: 14,
          }}
        >
          <MacDots />
          <div
            style={{
              color: "rgba(255,255,255,0.45)",
              flex: 1,
              fontFamily: MONO_FAMILY,
              fontSize: 12,
              marginRight: 56,
              textAlign: "center",
            }}
          >
            ~/project — zsh
          </div>
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.85)",
            fontFamily: MONO_FAMILY,
            fontSize: 16,
            lineHeight: `${lineHeight}px`,
            padding: `${terminalBodyPaddingTop}px 22px`,
          }}
        >
          {renderedLines.map((line, i) => {
            if (!line.isVisible) {
              return null;
            }
            const isActive = activeLine === line;
            const showCursor = isActive && Math.floor(frame / 12) % 2 === 0;
            const color =
              line.type === "success"
                ? accentColor
                : line.type === "command"
                  ? "rgba(255,255,255,0.95)"
                  : "rgba(255,255,255,0.7)";
            return (
              <div
                key={i}
                style={{
                  color,
                  whiteSpace: "pre",
                }}
              >
                {line.visible}
                {showCursor && (
                  <span
                    style={{
                      background: "rgba(255,255,255,0.85)",
                      display: "inline-block",
                      height: 18,
                      marginLeft: 2,
                      verticalAlign: "text-bottom",
                      width: 8,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Browser window — emerges from URL line */}
      <div
        style={{
          background: "#0a0a0a",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 16,
          boxShadow:
            "0 50px 120px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.06)",
          height: browserHeight,
          left: (1280 - browserWidth) / 2,
          opacity: browserOpacity,
          overflow: "hidden",
          position: "absolute",
          top: (720 - browserHeight) / 2,
          transform: `scale(${browserScale})`,
          transformOrigin: `${((originX - (1280 - browserWidth) / 2) / browserWidth) * 100}% ${((originY - (720 - browserHeight) / 2) / browserHeight) * 100}%`,
          width: browserWidth,
          willChange: "transform, opacity",
        }}
      >
        {/* Browser chrome */}
        <div
          style={{
            alignItems: "center",
            background: "rgba(20,20,22,0.95)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            gap: 14,
            height: 44,
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <MacDots />
          <div
            style={{
              alignItems: "center",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 13,
              color: "rgba(255,255,255,0.7)",
              display: "flex",
              flex: 1,
              fontFamily: MONO_FAMILY,
              fontSize: 12,
              height: 26,
              justifyContent: "center",
            }}
          >
            {siteUrl}
          </div>
          <div style={{ width: 60 }} />
        </div>
        {/* Page */}
        <div
          style={{
            alignItems: "flex-start",
            background: "linear-gradient(180deg, #0a0a0a 0%, #111118 60%, #0a0a0a 100%)",
            color: "white",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            inset: "44px 0 0 0",
            padding: "60px 80px",
            position: "absolute",
          }}
        >
          {/* nav */}
          <div
            style={{
              alignItems: "center",
              color: "rgba(255,255,255,0.7)",
              display: "flex",
              fontFamily: FONT_FAMILY,
              fontSize: 14,
              justifyContent: "space-between",
              left: 80,
              position: "absolute",
              right: 80,
              top: 22,
            }}
          >
            <div style={{ color: "white", fontWeight: 600 }}>Acme</div>
            <div style={{ display: "flex", gap: 24 }}>
              <span>Features</span>
              <span>Pricing</span>
              <span>Docs</span>
            </div>
          </div>

          {/* abstract shape */}
          <div
            style={{
              background: `radial-gradient(circle at 30% 30%, ${accentColor}55, transparent 70%)`,
              borderRadius: "50%",
              filter: "blur(20px)",
              height: 280,
              position: "absolute",
              right: 60,
              top: 120,
              width: 280,
            }}
          />
          <div
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.04), transparent)",
              border: `1px solid ${accentColor}55`,
              borderRadius: 24,
              height: 200,
              position: "absolute",
              right: 100,
              top: 160,
              transform: "rotate(12deg)",
              width: 200,
            }}
          />

          <div
            style={{
              color: accentColor,
              fontFamily: FONT_FAMILY,
              fontSize: 14,
              fontWeight: 500,
              marginTop: 50,
            }}
          >
            Now live
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              maxWidth: 560,
            }}
          >
            Ship faster.
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.65)",
              fontFamily: FONT_FAMILY,
              fontSize: 18,
              lineHeight: 1.5,
              maxWidth: 480,
            }}
          >
            From commit to global edge in seconds. No config. No drama.
          </div>
          <button
            style={{
              background: accentColor,
              border: "none",
              borderRadius: 10,
              boxShadow: `0 10px 30px ${accentColor}40`,
              color: "#0a0a0a",
              fontFamily: FONT_FAMILY,
              fontSize: 15,
              fontWeight: 600,
              marginTop: 8,
              padding: "14px 28px",
            }}
            type="button"
          >
            Get started →
          </button>
        </div>
      </div>

      {/* prevent unused fps warning if duration computed */}
      <div style={{ display: "none" }}>{durationInFrames}</div>
    </div>
  );
}
