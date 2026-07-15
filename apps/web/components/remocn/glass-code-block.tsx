/** biome-ignore-all lint/performance/useTopLevelRegex: # */
"use client";

import { interpolate, Sequence, useCurrentFrame } from "remotion";

export interface GlassCodeBlockProps {
  aura?: boolean;
  className?: string;
  code?: string;
  fontSize?: number;
  glassColor?: string;
  height?: number;
  showTrafficLights?: boolean;
  speed?: number;
  staggerFrames?: number;
  title?: string;
  width?: number;
}

const FONT_MONO = "var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace";

const DEFAULT_CODE = `import { motion } from "remotion";

// Generate a hero scene
export function Hero() {
  const frame = useCurrentFrame();
  const opacity = frame / 30;
  return <h1 style={{ opacity }}>Hello</h1>;
}`;

// Minimal regex tokenizer. NOT a real syntax highlighter — just enough to
// give the eye color anchors. Order matters: comments → strings → keywords.
const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "function",
  "const",
  "let",
  "var",
  "return",
  "if",
  "else",
  "for",
  "while",
  "new",
  "class",
  "extends",
  "default",
  "true",
  "false",
  "null",
  "undefined",
]);

type Token = {
  text: string;
  kind: "code" | "comment" | "string" | "keyword" | "number";
};

function tokenizeLine(line: string): Token[] {
  // Whole-line comment.
  const trimmed = line.trimStart();
  if (trimmed.startsWith("//")) {
    return [{ kind: "comment", text: line }];
  }

  const tokens: Token[] = [];
  // Split keeping delimiters: words, strings, numbers, everything else.
  const re = /("[^"]*"|'[^']*'|`[^`]*`|\b\d+\b|\b[A-Za-z_$][\w$]*\b|[^\w"']+)/g;
  let match: RegExpExecArray | null;
  // biome-ignore lint/suspicious/noAssignInExpressions: #
  while ((match = re.exec(line)) !== null) {
    const t = match[0];
    const first = t[0];
    if (first === '"' || first === "'" || first === "`") {
      tokens.push({ kind: "string", text: t });
    } else if (/^\d+$/.test(t)) {
      tokens.push({ kind: "number", text: t });
    } else if (/^[A-Za-z_$][\w$]*$/.test(t) && KEYWORDS.has(t)) {
      tokens.push({ kind: "keyword", text: t });
    } else {
      tokens.push({ kind: "code", text: t });
    }
  }
  return tokens;
}

const TOKEN_COLORS: Record<Token["kind"], string> = {
  code: "#e4e4e7",
  comment: "#52525b",
  keyword: "#c4b5fd",
  number: "#fcd34d",
  string: "#86efac",
};

export function GlassCodeBlock({
  code = DEFAULT_CODE,
  title = "hero.tsx",
  width = 760,
  height = 460,
  fontSize = 16,
  glassColor = "rgba(10, 10, 10, 0.6)",
  staggerFrames = 4,
  showTrafficLights = true,
  aura = false,
  speed = 1,
  className,
}: GlassCodeBlockProps) {
  const lines = code.split("\n");

  return (
    <div
      className={className}
      style={{
        alignItems: "center",
        display: "flex",
        inset: 0,
        justifyContent: "center",
        position: "absolute",
      }}
    >
      {aura && <BackdropAura />}

      {/* 1px gradient ring acting as a microborder */}
      <div
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 100%)",
          borderRadius: 16,
          boxShadow: "0 50px 120px rgba(0,0,0,0.55)",
          height,
          padding: 1,
          position: "relative",
          width,
        }}
      >
        <div
          style={{
            backdropFilter: "blur(16px)",
            background: glassColor,
            borderRadius: 15,
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
            display: "flex",
            flexDirection: "column",
            fontFamily: FONT_MONO,
            height: "100%",
            overflow: "hidden",
            WebkitBackdropFilter: "blur(16px)",
            width: "100%",
          }}
        >
          {/* Chrome */}
          <div
            style={{
              alignItems: "center",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              gap: 8,
              height: 40,
              padding: "0 16px",
            }}
          >
            {showTrafficLights && (
              <>
                <Light color="#ff5f57" />
                <Light color="#febc2e" />
                <Light color="#28c840" />
              </>
            )}
            <div
              style={{
                color: "#a1a1aa",
                flex: 1,
                fontSize: 12,
                letterSpacing: "0.02em",
                textAlign: "center",
              }}
            >
              {title}
            </div>
          </div>

          {/* Code body */}
          <div
            style={{
              display: "flex",
              flex: 1,
              flexDirection: "column",
              fontSize,
              gap: 4,
              lineHeight: 1.55,
              padding: "20px 24px",
            }}
          >
            {lines.map((line, i) => (
              <Sequence from={Math.round((i * staggerFrames) / speed)} key={i} layout="none">
                <CodeLine fontSize={fontSize} index={i} line={line} />
              </Sequence>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Light({ color }: { color: string }) {
  return (
    <div
      style={{
        background: color,
        borderRadius: "50%",
        height: 12,
        opacity: 0.6,
        width: 12,
      }}
    />
  );
}

function CodeLine({ line, index, fontSize }: { line: string; index: number; fontSize: number }) {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ty = interpolate(frame, [0, 8], [4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const tokens = tokenizeLine(line);
  // Render an empty line as a half-height spacer so blank lines still take
  // visual space without collapsing the gap.
  if (tokens.length === 0) {
    return <div style={{ height: fontSize * 0.8, opacity }} />;
  }
  return (
    <div
      style={{
        display: "flex",
        gap: 0,
        opacity,
        transform: `translateY(${ty}px)`,
        whiteSpace: "pre",
      }}
    >
      <span style={{ color: "#3f3f46", userSelect: "none", width: 28 }}>{String(index + 1).padStart(2, " ")}</span>
      <span>
        {tokens.map((t, i) => (
          <span key={i} style={{ color: TOKEN_COLORS[t.kind] }}>
            {t.text}
          </span>
        ))}
      </span>
    </div>
  );
}

function BackdropAura() {
  // Slow, low-amplitude blob behind the glass so the backdrop blur has
  // perceptible content to refract.
  const frame = useCurrentFrame();
  const t = frame / 60;
  const x = 50 + Math.sin(t) * 20;
  const y = 50 + Math.cos(t * 0.7) * 15;
  return (
    <div
      style={{
        background: `radial-gradient(circle at ${x}% ${y}%, rgba(56,189,248,0.22), transparent 50%), radial-gradient(circle at ${100 - x}% ${100 - y}%, rgba(168,85,247,0.18), transparent 55%)`,
        inset: 0,
        pointerEvents: "none",
        position: "absolute",
      }}
    />
  );
}
