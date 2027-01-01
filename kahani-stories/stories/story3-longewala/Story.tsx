import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { StoryShell, type SoundCue } from "../../src/story/StoryShell";
import { FONT_STACK } from "../../src/lib/constants";
import type { WordTiming } from "../../src/lib/timings";
import timings from "./timings.json";

export const STORY3_TOTAL_FRAMES = 1832; // ~61.1s @ 30fps

const CUTS = [180, 450, 900, 1350];

const HIGHLIGHT = [
  "1971",
  "50",
  "tanks",
  "desert",
  "stopped",
  "12",
  "lunchboxes",
  "120",
  "soldiers",
  "mines",
  "tiffin",
  "sand",
  "commander",
  "hours",
  "sunrise",
  "hunter",
  "graveyard",
];

const SOUNDS: SoundCue[] = [
  { at: 0, sfx: "whoosh-cinematic", volume: 0.8 },
  { at: 40, sfx: "impact-bass-1", volume: 0.85 },
  { at: 180, sfx: "whoosh", volume: 0.75 },
  { at: 200, sfx: "pop", volume: 0.65 },
  { at: 450, sfx: "glitch-1", volume: 0.7 },
  { at: 470, sfx: "impact-bass-2", volume: 0.85 },
  { at: 900, sfx: "riser", volume: 0.65 },
  { at: 920, sfx: "error", volume: 0.7 },
  { at: 1350, sfx: "impact-bass-1", volume: 0.9 },
];

export const Story: React.FC<{ showSafeZone?: boolean }> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <StoryShell
      image="lunchbox/scene_lunchbox_tanks.jpg"
      badge="🇮🇳 1971 WAR • BATTLE OF LONGEWALA"
      totalFrames={STORY3_TOTAL_FRAMES}
      cuts={CUTS}
      words={timings.words as WordTiming[]}
      highlight={HIGHLIGHT}
      voice="voice/lunchboxes_tanks.mp3"
      sounds={SOUNDS}
      showSafeZone={showSafeZone}
    >
      {/* SCENE 1 PROPS: 50 TANKS VS 12 LUNCHBOXES (Frames 40 - 180) */}
      {frame >= 40 && frame < 180 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.92)",
            border: "2px solid #FFD700",
            borderRadius: 16,
            padding: "14px 20px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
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
              fontSize: 20,
              fontWeight: 900,
              color: "#FFD700",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            ⚔️ THE IMPOSSIBLE DESERT STAND
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 32,
              fontWeight: 900,
              color: "#FFFFFF",
              marginTop: 4,
            }}
          >
            50 TANKS vs 12 STEEL LUNCHBOXES
          </div>
        </div>
      )}

      {/* SCENE 2 PROPS: MAJOR CHANDPURI MVC POLAROID (Frames 200 - 440) */}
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
            transform: `rotate(-2.5deg) scale(${spring({
              frame: frame - 200,
              fps,
              config: { damping: 14, stiffness: 200 },
            })})`,
            zIndex: 20,
          }}
        >
          <Img
            src={staticFile("lunchbox/kuldip_singh_chandpuri.jpg")}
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
            MAJ. KULDIP SINGH CHANDPURI MVC (120 MEN)
          </div>
        </div>
      )}

      {/* SCENE 3 PROPS: THE TIFFIN BLUFF (Frames 470 - 890) */}
      {frame >= 470 && frame < 890 && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.94)",
            border: "2px solid #FF3B30",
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
              color: "#FF3B30",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            🍱 THE MASTERSTROKE BLUFF:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 30,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            BURIED ORDINARY LUNCHBOXES
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: "#FFFFFF",
              fontWeight: 700,
              marginTop: 6,
            }}
          >
            Shiny metal lids poking out to mimic anti-tank mines!
          </div>
        </div>
      )}

      {/* SCENE 4 PROPS: 2 HOURS DELAYED (Frames 920 - 1340) */}
      {frame >= 920 && frame < 1340 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(20, 10, 5, 0.95)",
            border: "2px solid #DD6B20",
            borderRadius: 20,
            padding: "22px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(221,107,32,0.6)",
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
              color: "#DD6B20",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            ⏱️ TERROR IN THE DARK:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 38,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            2 FULL HOURS DELAYED!
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: "#FFFFFF",
              fontWeight: 700,
              marginTop: 4,
            }}
          >
            Enemy engineers probed every lunchbox with bayonets
          </div>
        </div>
      )}

      {/* SCENE 5 PROPS: IAF HUNTERS AIR STRIKE (Frames 1370 - 1832) */}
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
            ✈️ MORNING AIR STRIKE
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 30,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            IAF HUNTERS OBLITERATED 37 TANKS
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 18,
              color: "#A0AEC0",
              fontWeight: 600,
              marginTop: 4,
            }}
          >
            Saved by 12 steel lunchboxes & fearless courage
          </div>
        </div>
      )}
    </StoryShell>
  );
};
