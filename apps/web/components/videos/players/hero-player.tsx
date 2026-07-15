"use client";

import { Player } from "@remotion/player";
import { HeroVideo } from "../hero-video";

export function HeroPlayer() {
  return (
    <Player
      acknowledgeRemotionLicense
      autoPlay
      className="relative aspect-15/8 rounded-2xl bg-background"
      clickToPlay={false}
      component={HeroVideo}
      compositionHeight={648}
      compositionWidth={1152}
      controls={false}
      durationInFrames={520}
      fps={30}
      initiallyMuted
      loop
    />
  );
}
