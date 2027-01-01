import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { StoryShell, type SoundCue } from "../../src/story/StoryShell";
import { FONT_STACK } from "../../src/lib/constants";
import type { WordTiming } from "../../src/lib/timings";
import timings from "./timings.json";

export const STORY4_TOTAL_FRAMES = 2363; // ~78.8s @ 30fps

const CUTS = [220, 500, 950, 1400, 1800];

const HIGHLIGHT = [
  "90",
  "10",
  "बोटल्स",
  "कोल्ड",
  "द्रिंक",
  "फ्री",
  "99",
  "गलत",
  "13",
  "14",
  "दुकानदार",
  "बोतल",
  "कमाल",
  "रुपय",
];

const SOUNDS: SoundCue[] = [
  { at: 0, sfx: "whoosh-cinematic", volume: 0.8 },
  { at: 40, sfx: "pop", volume: 0.65 },
  { at: 220, sfx: "whoosh", volume: 0.75 },
  { at: 240, sfx: "error", volume: 0.7 },
  { at: 500, sfx: "glitch-1", volume: 0.7 },
  { at: 950, sfx: "pop", volume: 0.65 },
  { at: 1400, sfx: "impact-bass-2", volume: 0.85 },
  { at: 1800, sfx: "riser", volume: 0.65 },
];

export const Story: React.FC<{ showSafeZone?: boolean }> = ({ showSafeZone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <StoryShell
      image="canteen/scene_canteen_riddle.jpg"
      badge="🧠 VIRAL MATH RIDDLE • 99% FAIL"
      totalFrames={STORY4_TOTAL_FRAMES}
      cuts={CUTS}
      words={timings.words as WordTiming[]}
      highlight={HIGHLIGHT}
      voice="voice/canteen_riddle.mp3"
      sounds={SOUNDS}
      showSafeZone={showSafeZone}
    >
      {/* SCENE 1 PROPS: THE RIDDLE SETUP (Frames 40 - 220) */}
      {frame >= 40 && frame < 220 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(5, 7, 14, 0.92)",
            border: "2px solid #FFD700",
            borderRadius: 16,
            padding: "16px 20px",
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
            CANTEEN OFFER RULE:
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
            3 EMPTY BOTTLES = 1 FREE DRINK
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              color: "#38B2AC",
              fontWeight: 800,
              marginTop: 4,
            }}
          >
            ₹90 BUDGET (1 DRINK = ₹10)
          </div>
        </div>
      )}

      {/* SCENE 2 PROPS: 9 OR 12 ARE WRONG (Frames 240 - 490) */}
      {frame >= 240 && frame < 490 && (
        <div
          style={{
            position: "absolute",
            top: 240,
            left: 120,
            right: 120,
            background: "rgba(25, 5, 5, 0.95)",
            border: "2px solid #FF3B30",
            borderRadius: 20,
            padding: "20px 24px",
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(255,59,48,0.6)",
            transform: `scale(${spring({
              frame: frame - 240,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              color: "#FF3B30",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            ❌ 99% PEOPLE ANSWER:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 36,
              color: "#FFFFFF",
              fontWeight: 900,
              marginTop: 4,
            }}
          >
            "9 DRINKS" OR "12 DRINKS"
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            BOTH ARE COMPLETELY WRONG!
          </div>
        </div>
      )}

      {/* SCENE 3 PROPS: STEP 1 & 2 (Frames 520 - 1380) */}
      {frame >= 520 && frame < 1380 && (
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
              frame: frame - 520,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              background: "rgba(5, 7, 14, 0.92)",
              border: "2px solid #FFD700",
              borderRadius: 16,
              padding: "16px 22px",
            }}
          >
            <div
              style={{
                fontFamily: FONT_STACK,
                fontSize: 18,
                color: "#FFD700",
                fontWeight: 900,
              }}
            >
              STEP 1: ₹90 BUDGET
            </div>
            <div
              style={{
                fontFamily: FONT_STACK,
                fontSize: 28,
                color: "#FFFFFF",
                fontWeight: 900,
                marginTop: 4,
              }}
            >
              ➔ 9 DRINKS (9 EMPTY BOTTLES)
            </div>
          </div>

          {frame >= 960 && (
            <div
              style={{
                background: "rgba(5, 7, 14, 0.92)",
                border: "2px solid #48BB78",
                borderRadius: 16,
                padding: "16px 22px",
                transform: `scale(${spring({
                  frame: frame - 960,
                  fps,
                  config: { damping: 14, stiffness: 220 },
                })})`,
              }}
            >
              <div
                style={{
                  fontFamily: FONT_STACK,
                  fontSize: 18,
                  color: "#48BB78",
                  fontWeight: 900,
                }}
              >
                STEP 2: RETURN 9 EMPTY BOTTLES
              </div>
              <div
                style={{
                  fontFamily: FONT_STACK,
                  fontSize: 28,
                  color: "#FFFFFF",
                  fontWeight: 900,
                  marginTop: 4,
                }}
              >
                ➔ 3 FREE DRINKS (3 EMPTY BOTTLES)
              </div>
            </div>
          )}
        </div>
      )}

      {/* SCENE 4 PROPS: STEP 3 & TOTAL 13 (Frames 1410 - 1780) */}
      {frame >= 1410 && frame < 1780 && (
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
              color: "#38B2AC",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            STEP 3: RETURN 3 EMPTY BOTTLES
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 30,
              color: "#FFFFFF",
              fontWeight: 900,
              marginTop: 4,
            }}
          >
            ➔ 1 MORE FREE DRINK!
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 34,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 8,
            }}
          >
            TOTAL: 9 + 3 + 1 = 13 DRINKS!
          </div>
        </div>
      )}

      {/* SCENE 5 PROPS: THE GENIUS 14 DRINKS HACK (Frames 1810 - 2363) */}
      {frame >= 1810 && (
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
            textAlign: "center",
            zIndex: 20,
            boxShadow: "0 20px 45px rgba(0,0,0,0.85)",
            transform: `scale(${spring({
              frame: frame - 1810,
              fps,
              config: { damping: 14, stiffness: 220 },
            })})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 20,
              color: "#FF3B30",
              fontWeight: 900,
              textTransform: "uppercase",
            }}
          >
            🔥 THE GENIUS BORROW HACK:
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 26,
              color: "#FFFFFF",
              fontWeight: 900,
              marginTop: 6,
            }}
          >
            BORROW 2 BOTTLES ➔ GET 1 DRINK ➔ RETURN EMPTY
          </div>
          <div
            style={{
              fontFamily: FONT_STACK,
              fontSize: 40,
              color: "#FFD700",
              fontWeight: 900,
              marginTop: 10,
            }}
          >
            GRAND TOTAL = 14 DRINKS!
          </div>
        </div>
      )}
    </StoryShell>
  );
};
