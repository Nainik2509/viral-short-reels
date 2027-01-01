import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { StoryShell, type SoundCue } from "../../src/story/StoryShell";
import { FONT_STACK } from "../../src/lib/constants";
import type { WordTiming } from "../../src/lib/timings";
import timings from "./timings.json";

export const STORY2_TOTAL_FRAMES = 1819; // ~60.6s @ 30fps

const CUTS = [180, 450, 900, 1350];

const HIGHLIGHT = [
  "30000",
  "oxygen",
  "tank",
  "secret",
  "airplane",
  "explosive",
  "chemical",
  "candle",
  "burns",
  "15",
  "minutes",
  "dive",
  "breathe",
  "pilots",
  "impossible",
];

const SOUNDS: SoundCue[] = [
  { at: 0, sfx: "whoosh-cinematic", volume: 0.8 },
  { at: 40, sfx: "error", volume: 0.7 },
  { at: 180, sfx: "whoosh", volume: 0.75 },
  { at: 200, sfx: "pop", volume: 0.65 },
  { at: 450, sfx: "glitch-2", volume: 0.7 },
  { at: 470, sfx: "impact-bass-2", volume: 0.85 },
  { at: 900, sfx: "riser", volume: 0.65 },
  { at: 920, sfx: "impact-bass-1", volume: 0.9 },
  { at: 1350, sfx: "whoosh-cinematic", volume: 0.8 },
];

export const Story: React.FC<{ showSafeZone?: boolean }> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <StoryShell
      image="plane/scene_plane_oxygen.jpg"
      badge="✈️ AVIATION MYSTERY • 30,000 FT"
      totalFrames={STORY2_TOTAL_FRAMES}
      cuts={CUTS}
      words={timings.words as WordTiming[]}
      highlight={HIGHLIGHT}
      voice="voice/plane_oxygen.mp3"
      sounds={SOUNDS}
      showSafeZone={showSafeZone}
    >
      {/* SCENE 1 PROPS: ZERO OXYGEN TANKS WARNING (Frames 40 - 180) */}
      {frame >= 40 && frame < 180 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.92)",
            border: "2px solid #FF3B30",
            borderRadius: 16,
            padding: "14px 20px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 10px 30px rgba(255,59,48,0.6)",
            transform: `scale(${spring({
              frame: frame - 40,
              fps,
              config: { damping: 14, stiffness: 240 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              fontWeight: 900,
              color: "#FF3B30",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            ⚠️ TERRIFYING AVIATION FACT
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 34,
              fontWeight: 900,
              color: "#FFFFFF",
              marginTop: 4,
            }}
          >
            ZERO OXYGEN TANKS ONBOARD!
          </div>
        </div>
      )}

      {/* SCENE 2 PROPS: REAL MASK PHOTO (Frames 200 - 440) */}
      {frame >= 200 && frame < 440 && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 120,
            right: 120,
            background: "#FFFFFF",
            padding: "16px 16px 36px 16px",
            borderRadius: 8,
            boxShadow: "0 24px 60px rgba(0,0,0,0.9)",
            transform: `rotate(-2deg) scale(${spring({
              frame: frame - 200,
              fps,
              config: { damping: 14, stiffness: 200 },
            })})`,
            zIndex: 20,
          }}
        >
          <Img
            src={staticFile("plane/passenger_oxygen_masks.jpg")}
            style={{
              width: "100%",
              height: 380,
              objectFit: "cover",
              borderRadius: 4,
            }}
          />
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              fontWeight: 900,
              color: "#1A202C",
              marginTop: 12,
              textAlign: "center",
              letterSpacing: "0.04em",
            }}
          >
            METAL TANKS TOO HEAVY & EXPLOSIVE
          </div>
        </div>
      )}

      {/* SCENE 3 PROPS: CHEMICAL CANDLE METER (Frames 470 - 890) */}
      {frame >= 470 && frame < 890 && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.94)",
            border: "2px solid #FFD700",
            borderRadius: 20,
            padding: "20px 24px",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(0,0,0,0.85)",
            transform: `scale(${spring({
              frame: frame - 470,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 18,
              color: "#FFD700",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            🧪 HOW AIR IS CREATED IN MID-AIR:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 30,
              color: "#FFFFFF",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            CHEMICAL OXYGEN CANDLE
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              color: "#FF3B30",
              fontWeight: 800,
              marginTop: 8,
            }}
          >
            🔥 BURNS AT 500°F ABOVE YOUR HEAD
          </div>
        </div>
      )}

      {/* SCENE 4 PROPS: 15-MINUTE COUNTDOWN TIMER (Frames 920 - 1340) */}
      {frame >= 920 && frame < 1340 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(20, 5, 5, 0.95)",
            border: "2px solid #FF3B30",
            borderRadius: 20,
            padding: "22px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(255,59,48,0.5)",
            transform: `scale(${spring({
              frame: frame - 920,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 18,
              color: "#FF3B30",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            ⏱️ TOTAL EMERGENCY OXYGEN TIME:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 48,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 6,
              letterSpacing: "0.05em",
            }}
          >
            JUST 15 MINUTES!
          </div>
        </div>
      )}

      {/* SCENE 5 PROPS: EMERGENCY DIVE GAUGE (Frames 1370 - 1819) */}
      {frame >= 1370 && (
        <div
          style={{
            position: "absolute",
            top: 230,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.94)",
            border: "2px solid #38B2AC",
            borderRadius: 20,
            padding: "20px 24px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(0,0,0,0.85)",
            transform: `scale(${spring({
              frame: frame - 1370,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: "#38B2AC",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            📉 EMERGENCY DESCENT PROFILE
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 32,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            30,000 FT ➔ 10,000 FT
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: "#A0AEC0",
              fontWeight: 700,
              marginTop: 4,
            }}
          >
            Where atmosphere is thick enough to breathe!
          </div>
        </div>
      )}
    </StoryShell>
  );
};
