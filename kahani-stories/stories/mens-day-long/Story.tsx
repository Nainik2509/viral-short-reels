import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
} from "remotion";
import type { WordTiming } from "../../src/lib/timings";
import timings from "./timings.json";
import { TOTAL_FRAMES } from "./shots";
import { ACT_BOUNDARIES } from "./acts";
import { PixarVinylWorld } from "./PixarVinylWorld";
import { WidescreenOverlays } from "./WidescreenOverlays";

export const MENS_DAY_LONG_TOTAL_FRAMES = TOTAL_FRAMES; // 5000 frames @ 30fps = 166.6s

export const Story: React.FC = () => {
  const words = timings.words as WordTiming[];

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      {/* ──────────────────────────────────────────────────────── */}
      {/* 3D PIXAR/VINYL WORLD (PHYSICAL PROPS, METERS & CLUES)   */}
      {/* ──────────────────────────────────────────────────────── */}
      <PixarVinylWorld />

      {/* ──────────────────────────────────────────────────────── */}
      {/* CINEMATIC WIDESCREEN 16:9 KINETIC STAMPS & CAPTIONS     */}
      {/* ──────────────────────────────────────────────────────── */}
      <WidescreenOverlays words={words} />

      {/* ──────────────────────────────────────────────────────── */}
      {/* AUDIO ENGINE: VOICEOVER, BGM & NARRATIVE CUE SFX        */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* Master Voiceover on Frame 0 */}
      <Audio
        src={staticFile("voice/mens_day_long.mp3")}
        volume={1.0}
      />

      {/* Atmospheric Cinematic BGM Bed (-18 dB under voice) */}
      <Audio
        src={staticFile("music/industrial_cinematic_bgm.mp3")}
        volume={0.14}
        loop
      />

      {/* SFX Hits at Key Life-Stage Cues (Exact Word Alignment) */}
      {/* Act 1: Boyhood */}
      <Sequence from={0} durationInFrames={40}>
        <Audio src={staticFile("sfx/whoosh-cinematic.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={144} durationInFrames={35}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={400} durationInFrames={30}>
        <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.35} />
      </Sequence>

      {/* Act 2: The Crucible (780 - "Then comes 19...") */}
      <Sequence from={ACT_BOUNDARIES.act2_start} durationInFrames={50}>
        <Audio src={staticFile("sfx/impact-bass-1.mp3")} volume={0.5} />
      </Sequence>
      <Sequence from={1200} durationInFrames={30}>
        <Audio src={staticFile("sfx/notification.mp3")} volume={0.4} />
      </Sequence>
      <Sequence from={1468} durationInFrames={30}>
        <Audio src={staticFile("sfx/ping.mp3")} volume={0.35} />
      </Sequence>

      {/* Act 3: The Silent Provider (1560 - "By 30...") */}
      <Sequence from={ACT_BOUNDARIES.act3_start} durationInFrames={50}>
        <Audio src={staticFile("sfx/impact-bass-2.mp3")} volume={0.5} />
      </Sequence>
      <Sequence from={1743} durationInFrames={35}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.35} />
      </Sequence>
      <Sequence from={2000} durationInFrames={30}>
        <Audio src={staticFile("sfx/click-soft.mp3")} volume={0.4} />
      </Sequence>

      {/* Act 4: The Shield (2380 - "By 40...") */}
      <Sequence from={ACT_BOUNDARIES.act4_start} durationInFrames={55}>
        <Audio src={staticFile("sfx/impact-bass-1.mp3")} volume={0.5} />
      </Sequence>
      <Sequence from={2850} durationInFrames={40}>
        <Audio src={staticFile("sfx/glitch-1.mp3")} volume={0.4} />
      </Sequence>

      {/* Act 5: Autumn Porch / Living Monument (3240 - "And then...") */}
      <Sequence from={ACT_BOUNDARIES.act5_start} durationInFrames={45}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.45} />
      </Sequence>
      <Sequence from={3700} durationInFrames={40}>
        <Audio src={staticFile("sfx/sparkle.mp3")} volume={0.4} />
      </Sequence>

      {/* Act 6: The Salute (4075 - "To the boys...") */}
      <Sequence from={ACT_BOUNDARIES.act6_start} durationInFrames={60}>
        <Audio src={staticFile("sfx/riser.mp3")} volume={0.5} />
      </Sequence>
      <Sequence from={ACT_BOUNDARIES.act6_climax} durationInFrames={60}>
        <Audio src={staticFile("sfx/impact-bass-2.mp3")} volume={0.5} />
      </Sequence>
      <Sequence from={4850} durationInFrames={60}>
        <Audio src={staticFile("sfx/chime.mp3")} volume={0.5} />
      </Sequence>
    </AbsoluteFill>
  );
};
