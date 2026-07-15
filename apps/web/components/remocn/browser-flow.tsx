"use client";

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface BrowserFlowProps {
  className?: string;
  speed?: number;
  url?: string;
}

const FONT_FAMILY = "var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";
const MONO_FAMILY = "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace";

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

function CursorSVG() {
  return (
    <svg fill="none" height="28" viewBox="0 0 22 28" width="22">
      <path
        d="M2 2L2 22L7 17.5L10.5 25L13.5 23.5L10 16L17 16L2 2Z"
        fill="white"
        stroke="black"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

export function BrowserFlow({ url = "quatro.dev", speed = 1, className }: BrowserFlowProps) {
  const frame = useCurrentFrame() * speed;
  const { fps } = useVideoConfig();

  // ── Browser dimensions ────────────────────────────
  const browserWidth = 1100;
  const browserHeight = 620;
  const chromeHeight = 56;
  const browserLeft = (1280 - browserWidth) / 2;
  const browserTop = (720 - browserHeight) / 2;

  // ── URL typing (frames 0..40) ─────────────────────
  const typingProgress = interpolate(frame, [4, 38], [0, url.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typedChars = Math.floor(typingProgress);
  const typedUrl = url.slice(0, typedChars);
  const showCaret = frame < 50 && Math.floor(frame / 12) % 2 === 0;

  // Autocomplete suggestion appears once a few chars typed
  const showSuggestion = typedChars >= 2 && frame < 48;
  const suggestion = url;

  // ── Progress bar ──────────────────────────────────
  // 40..50: 0 -> 15
  // 50..65: hold at 15
  // 65..85: 15 -> 100
  // 85..95: fade out
  let progress = 0;
  if (frame < 40) {
    progress = 0;
  } else if (frame < 50) {
    progress = interpolate(frame, [40, 50], [0, 15], {
      extrapolateRight: "clamp",
    });
  } else if (frame < 65) {
    progress = 15;
  } else if (frame < 85) {
    progress = interpolate(frame, [65, 85], [15, 100], {
      extrapolateRight: "clamp",
    });
  } else {
    progress = 100;
  }

  const progressOpacity =
    frame < 40
      ? 0
      : frame < 85
        ? 1
        : interpolate(frame, [85, 95], [1, 0], {
            extrapolateRight: "clamp",
          });

  // ── Page render ───────────────────────────────────
  const pageStart = 95;
  const pageOpacity = interpolate(frame, [pageStart, pageStart + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Page scroll & cursor motion ───────────────────
  const scrollStart = 115;
  const scrollEnd = 230;
  const scrollT = interpolate(frame, [scrollStart, scrollEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scrollEased = easeInOut(scrollT);
  const maxScroll = 150;
  const scrollY = scrollEased * maxScroll;

  // Cursor path: starts off the address bar area, moves down toward CTA inside viewport
  // Coordinates relative to the full 1280x720 frame.
  const cursorStartX = browserLeft + 380;
  const cursorStartY = browserTop + chromeHeight + 60;
  const cursorEndX = browserLeft + browserWidth / 2 - 100;
  const cursorEndY = browserTop + chromeHeight + 380;

  const cursorT = interpolate(frame, [pageStart + 5, scrollEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorEased = easeInOut(cursorT);
  // arc bias on Y for organic feel
  const arcOffset = Math.sin(cursorEased * Math.PI) * 30;
  const cursorX = cursorStartX + (cursorEndX - cursorStartX) * cursorEased + arcOffset * 0.6;
  const cursorY = cursorStartY + (cursorEndY - cursorStartY) * cursorEased - arcOffset;

  // Click animation near the end
  const clickFrame = scrollEnd + 4;
  const clickSpring = spring({
    config: { damping: 12, mass: 0.4, stiffness: 220 },
    durationInFrames: 18,
    fps,
    frame: frame - clickFrame,
  });
  const cursorClickScale = interpolate(clickSpring, [0, 0.4, 1], [1, 0.85, 1], {
    extrapolateRight: "clamp",
  });
  const buttonClickScale =
    frame >= clickFrame
      ? interpolate(clickSpring, [0, 0.4, 1], [1, 0.98, 1], {
          extrapolateRight: "clamp",
        })
      : 1;

  // Address bar focus state (highlighted while typing)
  const addressFocused = frame < 50;

  return (
    <div
      className={className}
      style={{
        fontFamily: FONT_FAMILY,
        inset: 0,
        overflow: "hidden",
        position: "absolute",
      }}
    >
      {/* Browser window */}
      <div
        style={{
          background: "#0a0a0c",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 16,
          boxShadow: "0 50px 120px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
          height: browserHeight,
          left: browserLeft,
          overflow: "hidden",
          position: "absolute",
          top: browserTop,
          width: browserWidth,
        }}
      >
        {/* Chrome */}
        <div
          style={{
            alignItems: "center",
            background: "rgba(20,20,24,0.95)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            gap: 14,
            height: chromeHeight,
            paddingLeft: 18,
            paddingRight: 18,
            position: "relative",
          }}
        >
          <MacDots />
          {/* nav arrows */}
          <div
            style={{
              color: "rgba(255,255,255,0.35)",
              display: "flex",
              fontSize: 16,
              gap: 6,
              marginLeft: 8,
            }}
          >
            <span>‹</span>
            <span>›</span>
          </div>
          {/* address bar */}
          <div
            style={{
              alignItems: "center",
              background: addressFocused ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.05)",
              border: `1px solid ${addressFocused ? "rgba(120,160,255,0.45)" : "rgba(255,255,255,0.07)"}`,
              borderRadius: 16,
              boxShadow: addressFocused ? "0 0 0 3px rgba(120,160,255,0.12)" : "none",
              color: "rgba(255,255,255,0.85)",
              display: "flex",
              flex: 1,
              fontFamily: MONO_FAMILY,
              fontSize: 13,
              height: 32,
              paddingLeft: 14,
              paddingRight: 14,
              position: "relative",
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.4)", marginRight: 8 }}>⌕</span>
            <span>{typedUrl}</span>
            {showCaret && (
              <span
                style={{
                  background: "rgba(255,255,255,0.85)",
                  display: "inline-block",
                  height: 16,
                  marginLeft: 1,
                  width: 1.5,
                }}
              />
            )}

            {/* Autocomplete suggestion dropdown */}
            {showSuggestion && (
              <div
                style={{
                  alignItems: "center",
                  background: "rgba(22,22,26,0.98)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 10,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
                  color: "rgba(255,255,255,0.85)",
                  display: "flex",
                  fontFamily: MONO_FAMILY,
                  fontSize: 13,
                  gap: 10,
                  left: 0,
                  padding: "10px 14px",
                  position: "absolute",
                  right: 0,
                  top: "calc(100% + 6px)",
                  zIndex: 10,
                }}
              >
                <span style={{ color: "rgba(255,255,255,0.4)" }}>↗</span>
                <span>
                  <span style={{ color: "white" }}>{typedUrl}</span>
                  <span style={{ color: "rgba(255,255,255,0.4)" }}>{suggestion.slice(typedChars)}</span>
                </span>
              </div>
            )}
          </div>
          <div style={{ width: 60 }} />

          {/* Progress bar */}
          <div
            style={{
              bottom: 0,
              height: 2,
              left: 0,
              opacity: progressOpacity,
              position: "absolute",
              right: 0,
            }}
          >
            <div
              style={{
                background: "linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)",
                boxShadow: "0 0 8px rgba(96,165,250,0.6)",
                height: "100%",
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        {/* Page viewport */}
        <div
          style={{
            background: "#0a0a0c",
            bottom: 0,
            left: 0,
            opacity: pageOpacity,
            overflow: "hidden",
            position: "absolute",
            right: 0,
            top: chromeHeight,
          }}
        >
          <div
            style={{
              left: 0,
              position: "absolute",
              right: 0,
              top: 0,
              transform: `translateY(${-scrollY}px)`,
              willChange: "transform",
            }}
          >
            <iframe className="h-screen w-full select-none" src={url} title={url} />
          </div>
        </div>
      </div>

      {/* Virtual cursor */}
      {frame >= pageStart && (
        <div
          style={{
            filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))",
            left: cursorX,
            position: "absolute",
            top: cursorY,
            transform: `scale(${cursorClickScale})`,
            transformOrigin: "top left",
            willChange: "transform",
            zIndex: 9999,
          }}
        >
          <CursorSVG />
        </div>
      )}
    </div>
  );
}
