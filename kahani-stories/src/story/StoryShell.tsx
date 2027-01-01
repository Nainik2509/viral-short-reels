import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Captions, SafeZoneGuide } from "../captions";
import { FONT_STACK, SFX_GAIN } from "../lib/constants";
import type { WordTiming } from "../lib/timings";

export interface SoundCue {
  /** Frame the effect starts on. */
  at: number;
  /** File name in sfx/, without .mp3. */
  sfx: string;
  volume: number;
}

const SOUND_FRAMES = 25;
const FLASH_FRAMES = 8;

interface StoryShellProps {
  image: string;
  badge: string;
  totalFrames: number;
  /** Frames that get a white flash. */
  cuts: number[];
  words: WordTiming[];
  highlight: string[];
  voice: string;
  sounds: SoundCue[];
  showSafeZone?: boolean;
  /** The story's own cards and props. */
  children: React.ReactNode;
}

/** Background, hook badge, flashes, captions and audio shared by the photo stories. */
export const StoryShell: React.FC<StoryShellProps> = ({
  image,
  badge,
  totalFrames,
  cuts,
  words,
  highlight,
  voice,
  sounds,
  showSafeZone = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flashOpacity = Math.max(
    0,
    ...cuts
      .filter((cut) => frame >= cut && frame < cut + FLASH_FRAMES)
      .map((cut) => 1 - (frame - cut) / FLASH_FRAMES),
  );
  const zoom = interpolate(frame, [0, totalFrames], [1.02, 1.18], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#05070E", overflow: "hidden" }}>
      {/* 3D Scene Base Visual */}
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Img
          src={staticFile(image)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.85) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* TOP HOOK PILL BADGE */}
      {frame >= 10 && (
        <div
          style={{
            position: "absolute",
            top: 130,
            left: 0,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 20,
            transform: `scale(${spring({
              frame: frame - 10,
              fps,
              config: { damping: 12, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              background: "#FF3B30",
              color: "#FFFFFF",
              fontFamily: FONT_STACK,
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "10px 32px",
              borderRadius: 40,
              border: "2px solid rgba(255,255,255,0.6)",
              boxShadow: "0 8px 30px rgba(255,59,48,0.7)",
            }}
          >
            {badge}
          </div>
        </div>
      )}

      {children}

      {flashOpacity > 0 && (
        <AbsoluteFill
          style={{ backgroundColor: "#FFFFFF", opacity: flashOpacity, zIndex: 30, pointerEvents: "none" }}
        />
      )}

      {words.length > 0 && (
        <Captions words={words} wordsPerChunk={2} highlight={highlight} accent="#FFD700" fontSize={78} />
      )}

      <Audio src={staticFile(voice)} volume={1.0} />
      <Audio src={staticFile("music/industrial_cinematic_bgm.mp3")} volume={0.14} />

      {/* Sequence makes each effect play from its own start, not from the video's. */}
      {sounds.map(({ at, sfx, volume }) => (
        <Sequence key={`${sfx}-${at}`} from={at} durationInFrames={SOUND_FRAMES} layout="none">
          <Audio src={staticFile(`sfx/${sfx}.mp3`)} volume={volume * SFX_GAIN} />
        </Sequence>
      ))}

      {showSafeZone && <SafeZoneGuide />}
    </AbsoluteFill>
  );
};
