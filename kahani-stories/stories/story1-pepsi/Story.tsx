import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { StoryShell, type SoundCue } from "../../src/story/StoryShell";
import { FONT_STACK } from "../../src/lib/constants";
import type { WordTiming } from "../../src/lib/timings";
import timings from "./timings.json";

export const STORY1_TOTAL_FRAMES = 1867; // ~62.2s @ 30fps

const CUTS = [180, 450, 900, 1400];

const HIGHLIGHT = [
  "1989",
  "sixth",
  "navy",
  "pepsi",
  "broke",
  "rubles",
  "worthless",
  "submarines",
  "cruiser",
  "frigate",
  "warships",
  "fleet",
  "disarming",
  "soviet",
  "steel",
  "cans",
];

const SOUNDS: SoundCue[] = [
  { at: 0, sfx: "whoosh-cinematic", volume: 0.8 },
  { at: 40, sfx: "impact-bass-1", volume: 0.85 },
  { at: 180, sfx: "whoosh", volume: 0.75 },
  { at: 200, sfx: "pop", volume: 0.65 },
  { at: 450, sfx: "glitch-1", volume: 0.7 },
  { at: 470, sfx: "impact-bass-2", volume: 0.85 },
  { at: 900, sfx: "whoosh", volume: 0.75 },
  { at: 920, sfx: "pop", volume: 0.65 },
  { at: 1400, sfx: "impact-bass-1", volume: 0.85 },
];

export const Story: React.FC<{ showSafeZone?: boolean }> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <StoryShell
      image="pepsi/scene_pepsi_navy.jpg"
      badge="🔥 TRUE STORY • COLD WAR 1989"
      totalFrames={STORY1_TOTAL_FRAMES}
      cuts={CUTS}
      words={timings.words as WordTiming[]}
      highlight={HIGHLIGHT}
      voice="voice/pepsi_navy.mp3"
      sounds={SOUNDS}
      showSafeZone={showSafeZone}
    >
      {/* SCENE 1 PROPS: 6TH LARGEST FLEET TICKER (Frames 40 - 180) */}
      {frame >= 40 && frame < 180 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.9)",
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
              fontSize: 22,
              fontWeight: 900,
              color: "#FFD700",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            ⚠️ MILITARY RANKING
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
            #6 LARGEST FLEET ON EARTH
          </div>
        </div>
      )}

      {/* SCENE 2 PROPS: ARCHIVAL KHRUSHCHEV PHOTO (Frames 200 - 440) */}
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
            src={staticFile("pepsi/khrushchev_pepsi_1959.jpg")}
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
            SOVIET UNION: BROKE RUBLES • WANTED PEPSI
          </div>
        </div>
      )}

      {/* SCENE 3 PROPS: THE FLEET MANIFEST (Frames 470 - 890) */}
      {frame >= 470 && frame < 890 && (
        <div
          style={{
            position: "absolute",
            top: 220,
            left: 120,
            right: 120,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            zIndex: 20,
            transform: `scale(${spring({
              frame: frame - 470,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              background: "rgba(5, 7, 14, 0.92)",
              border: "2px solid #FF3B30",
              borderRadius: 16,
              padding: "18px 24px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.8)",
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
              SOVIET FLEET TRANSFERRED TO PEPSI:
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
              ⚓ 17 SUBMARINES
            </div>
            <div
              style={{
                fontFamily: FONT_STACK,
                fontSize: 26,
                color: "#FFFFFF",
                fontWeight: 800,
                marginTop: 4,
              }}
            >
              🚢 1 CRUISER • 1 FRIGATE • 3 WARSHIPS
            </div>
          </div>

          {/* Submarine Archival Inset */}
          <div
            style={{
              background: "#FFFFFF",
              padding: "10px",
              borderRadius: 8,
              boxShadow: "0 15px 30px rgba(0,0,0,0.7)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <Img
              src={staticFile("pepsi/soviet_submarine.jpg")}
              style={{
                width: 130,
                height: 90,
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
              }}
            >
              ACTUAL SOVIET FOXTROT SUBMARINE FLEET
            </div>
          </div>
        </div>
      )}

      {/* SCENE 4 PROPS: CEO JOKE QUOTE (Frames 920 - 1380) */}
      {frame >= 920 && frame < 1380 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(10, 20, 45, 0.95)",
            border: "2px solid #38B2AC",
            borderRadius: 20,
            padding: "24px",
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
              color: "#38B2AC",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            PEPSI CEO TO U.S. NATIONAL SECURITY ADVISOR:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 30,
              color: "#FFD700",
              fontWeight: 900,
              lineHeight: 1.25,
              marginTop: 10,
              fontStyle: "italic",
            }}
          >
            "WE ARE DISARMING THE SOVIET UNION FASTER THAN YOU ARE."
          </div>
        </div>
      )}

      {/* SCENE 5 PROPS: SCRAP RECYCLING OUTRO (Frames 1410 - 1867) */}
      {frame >= 1410 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.92)",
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
              fontSize: 22,
              color: "#48BB78",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            ⚔️ FLEET SOLD TO SWEDISH RECYCLING
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 32,
              color: "#FFFFFF",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            MELTED DOWN INTO SODA CANS
          </div>
        </div>
      )}
    </StoryShell>
  );
};
