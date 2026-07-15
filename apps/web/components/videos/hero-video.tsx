// components/remotion/hero-video.tsx

import { AbsoluteFill, Sequence } from "remotion";
import { DynamicGrid } from "@/components/remocn/dynamic-grid";
import { SoftBlurIn } from "@/components/remocn/soft-blur-in";
import { GlassCodeBlock } from "../remocn/glass-code-block";

export function HeroVideo() {
  return (
    <AbsoluteFill className="select-none">
      <DynamicGrid
        background="var(--background)"
        cellSize={40}
        direction="diagonal"
        lineColor="var(--border)"
        speed={0.5}
      />

      <Sequence durationInFrames={150} from={0}>
        <AbsoluteFill>
          <SoftBlurIn blur={12} color="var(--text-primary)" text="Quatro, The new age" />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={150}>
        <AbsoluteFill>
          <GlassCodeBlock title="hero.tsx" />
        </AbsoluteFill>
      </Sequence>

      {/* <Sequence durationInFrames={90} from={180}>
        <AbsoluteFill>
          <ZoomThroughTransition background="var(--background)" speed={1} targetScale={20}>
            <LogoIcon />
          </ZoomThroughTransition>
        </AbsoluteFill>
      </Sequence>

      <Sequence durationInFrames={90} from={270}>
        <AbsoluteFill>
          <EcosystemConstellation accentColor="#a855f7" centerLabel="V" satelliteCount={6} />
        </AbsoluteFill>
      </Sequence>

      <Sequence durationInFrames={90} from={360}>
        <AbsoluteFill>
          <HeroDeviceAssemble accentColor="var(--primary)" assembleStart={0} device="laptop" />
        </AbsoluteFill>
      </Sequence> */}
    </AbsoluteFill>
  );
}
