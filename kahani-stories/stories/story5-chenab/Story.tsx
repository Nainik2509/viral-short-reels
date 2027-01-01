import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { StoryShell, type SoundCue } from "../../src/story/StoryShell";
import { FONT_STACK } from "../../src/lib/constants";
import type { WordTiming } from "../../src/lib/timings";
import timings from "./timings.json";

export const STORY5_TOTAL_FRAMES = 2060; // ~68.7s @ 30fps

const CUTS = [180, 450, 900, 1400];

const HIGHLIGHT = [
  "359",
  "35",
  "आईफेल",
  "तावर",
  "कुतुब",
  "मीनार",
  "चेनाब",
  "ब्रिज",
  "रेलवे",
  "कमाल",
  "इंजीनियरिंग",
  "तूफान",
  "266",
  "ट्रेन",
  "कश्मीर",
];

const SOUNDS: SoundCue[] = [
  { at: 0, sfx: "whoosh-cinematic", volume: 0.8 },
  { at: 40, sfx: "impact-bass-1", volume: 0.85 },
  { at: 180, sfx: "whoosh", volume: 0.75 },
  { at: 200, sfx: "pop", volume: 0.65 },
  { at: 450, sfx: "glitch-1", volume: 0.7 },
  { at: 470, sfx: "impact-bass-2", volume: 0.85 },
  { at: 900, sfx: "riser", volume: 0.65 },
  { at: 1400, sfx: "impact-bass-1", volume: 0.9 },
];

export const Story: React.FC<{ showSafeZone?: boolean }> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <StoryShell
      image="chenab/scene_chenab_bridge.jpg"
      badge="🏔️ ENGINEERING MARVEL • 359 METERS"
      totalFrames={STORY5_TOTAL_FRAMES}
      cuts={CUTS}
      words={timings.words as WordTiming[]}
      highlight={HIGHLIGHT}
      voice="voice/chenab_bridge.mp3"
      sounds={SOUNDS}
      showSafeZone={showSafeZone}
    >
      {/* SCENE 1 PROPS: EIFFEL TOWER COMPARISON (Frames 40 - 180) */}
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
            ALTITUDE RECORD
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
            35 METERS HIGHER THAN EIFFEL TOWER!
          </div>
        </div>
      )}

      {/* SCENE 2 PROPS: REAL ARCH BRIDGE PHOTO (Frames 200 - 440) */}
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
            src={staticFile("chenab/real_chenab_bridge.jpg")}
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
            CHENAB ARCH BRIDGE: 359 METERS TALL
          </div>
        </div>
      )}

      {/* SCENE 3 PROPS: EXTREME WIND RESISTANCE (Frames 470 - 890) */}
      {frame >= 470 && frame < 890 && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.94)",
            border: "2px solid #38B2AC",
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
              color: "#38B2AC",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            🌪️ EXTREME CLIMATE DEFENSE:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 34,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            266 KM/H WIND RESISTANT
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              color: "#FFFFFF",
              fontWeight: 800,
              marginTop: 6,
            }}
          >
            Survives Zone-V Earthquakes & -20°C Freezing Ice
          </div>
        </div>
      )}

      {/* SCENE 4 PROPS: BLAST PROOF SPECIAL STEEL (Frames 920 - 1380) */}
      {frame >= 920 && frame < 1380 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(10, 20, 45, 0.95)",
            border: "2px solid #FFD700",
            borderRadius: 20,
            padding: "22px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(0,0,0,0.85)",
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
              color: "#FFD700",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            🛡️ DEFENSE SPECIFICATIONS:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 34,
              color: "#FFFFFF",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            BLAST-PROOF SPECIAL STEEL
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: "#A0AEC0",
              fontWeight: 700,
              marginTop: 6,
            }}
          >
            Engineered to survive direct military bomb blasts
          </div>
        </div>
      )}

      {/* SCENE 5 PROPS: CONNECTING KASHMIR (Frames 1410 - 2060) */}
      {frame >= 1410 && (
        <div
          style={{
            position: "absolute",
            top: 230,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.94)",
            border: "2px solid #48BB78",
            borderRadius: 20,
            padding: "20px 24px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(0,0,0,0.85)",
            transform: `scale(${spring({
              frame: frame - 1410,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: "#48BB78",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            🇮🇳 HISTORIC MILESTONE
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
            KASHMIR DIRECTLY CONNECTED BY RAIL!
          </div>
        </div>
      )}
    </StoryShell>
  );
};
