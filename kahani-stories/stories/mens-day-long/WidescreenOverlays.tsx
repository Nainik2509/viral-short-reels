import React, { useMemo } from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { chunkWords, type WordTiming } from "../../src/lib/timings";
import { FONT_STACK } from "../../src/lib/constants";

export interface WidescreenOverlaysProps {
  words: WordTiming[];
}

const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export const WidescreenOverlays: React.FC<WidescreenOverlaysProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Key dramatic highlight words for golden glow
  const highlightSet = useMemo(
    () =>
      new Set(
        [
          "childhood",
          "seven",
          "scars",
          "airplanes",
          "fearless",
          "nineteen",
          "strong",
          "safety",
          "thirty",
          "shoes",
          "luxury",
          "forty",
          "shield",
          "invincible",
          "lightning",
          "armor",
          "silver",
          "monument",
          "brave",
          "shelter",
          "sacrifices",
          "honor",
          "happy",
          "mens",
          "day",
          "international",
        ].map(clean)
      ),
    []
  );

  // Widescreen 3-word chunks for easy, non-intrusive viewing
  const chunks = useMemo(() => chunkWords(words, 3), [words]);

  const idx = chunks.findIndex((c, i) => {
    const holdUntil = Math.min(chunks[i + 1]?.start ?? Infinity, c.end + 0.35);
    return t >= c.start && t < holdUntil;
  });

  const currentChunk = idx >= 0 ? chunks[idx] : null;

  // Caption spring pop
  const chunkAge = currentChunk ? Math.max(0, (t - currentChunk.start) * fps) : 0;
  const captionScale = currentChunk
    ? 0.9 + 0.1 * spring({ frame: chunkAge, fps, config: { damping: 14, stiffness: 240 }, durationInFrames: 8 })
    : 1;

  // Dynamic Top Kinetic Chapter Badges & Stamps
  let kineticStamp: { text: string; sub?: string; color: string; bg: string; popFrame: number } | null = null;

  if (frame >= 0 && frame < 780) {
    kineticStamp = {
      text: "STAGE 1 • THE PLAYFUL BOY (AGE 7)",
      sub: "When scraped knees were his only scars",
      color: "#050811",
      bg: "#FCD34D",
      popFrame: 15,
    };
  } else if (frame >= 780 && frame < 1560) {
    kineticStamp = {
      text: "STAGE 2 • THE CRUCIBLE (AGE 19)",
      sub: "'You're a man now. You have to be strong.'",
      color: "#FFFFFF",
      bg: "#0284C7",
      popFrame: 785,
    };
  } else if (frame >= 1560 && frame < 2380) {
    kineticStamp = {
      text: "STAGE 3 • THE PROVIDER (AGE 30)",
      sub: "Four years in the same shoes so family never worries",
      color: "#FFFFFF",
      bg: "#D97706",
      popFrame: 1565,
    };
  } else if (frame >= 2380 && frame < 3240) {
    kineticStamp = {
      text: "STAGE 4 • THE SHIELD (AGE 42)",
      sub: "Absorbing the storm so home stays safe",
      color: "#FFFFFF",
      bg: "#1E3A8A",
      popFrame: 2385,
    };
  } else if (frame >= 3240 && frame < 4075) {
    kineticStamp = {
      text: "STAGE 5 • THE LIVING MONUMENT (AGE 70)",
      sub: "Watching the family he built stone by stone",
      color: "#050811",
      bg: "#F59E0B",
      popFrame: 3245,
    };
  } else if (frame >= 4075) {
    kineticStamp = {
      text: "HAPPY INTERNATIONAL MEN'S DAY 🌟",
      sub: "November 19 • Honoring Every Son, Brother & Father",
      color: "#050811",
      bg: "#FFD700",
      popFrame: 4080,
    };
  }

  // Stamp spring pop
  const stampAge = kineticStamp ? Math.max(0, frame - kineticStamp.popFrame) : 0;
  const stampScale = kineticStamp
    ? spring({ frame: stampAge, fps, config: { damping: 12, stiffness: 220 } })
    : 1;

  // Flash cut opacity on major scene transitions
  const flashOpacity = [0, 780, 1560, 2380, 3240, 4075].reduce((acc, cut) => {
    if (frame >= cut && frame < cut + 6) {
      return Math.max(acc, 1 - (frame - cut) / 6);
    }
    return acc;
  }, 0);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* ──────────────────────────────────────────────────────── */}
      {/* TOP KINETIC STAMPS (High-Impact Life Stage Headers)      */}
      {/* ──────────────────────────────────────────────────────── */}
      {kineticStamp && (
        <div
          style={{
            position: "absolute",
            top: 105,
            left: 0,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${stampScale})`,
            zIndex: 35,
          }}
        >
          <div
            style={{
              background: kineticStamp.bg,
              color: kineticStamp.color,
              fontFamily: FONT_STACK,
              fontSize: 30,
              fontWeight: 950,
              letterSpacing: "0.08em",
              padding: "10px 32px",
              borderRadius: 16,
              boxShadow: `0 10px 35px rgba(0,0,0,0.6), 0 0 25px ${kineticStamp.bg}66`,
              textTransform: "uppercase",
            }}
          >
            {kineticStamp.text}
          </div>
          {kineticStamp.sub && (
            <div
              style={{
                marginTop: 6,
                background: "rgba(5, 10, 24, 0.78)",
                backdropFilter: "blur(12px)",
                color: "#F8FAFC",
                fontFamily: FONT_STACK,
                fontSize: 19,
                fontWeight: 600,
                letterSpacing: "0.04em",
                padding: "6px 22px",
                borderRadius: 20,
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              {kineticStamp.sub}
            </div>
          )}
        </div>
      )}

      {/* ──────────────────────────────────────────────────────── */}
      {/* WIDESCREEN CINEMATIC SUBTITLES / CAPTIONS                */}
      {/* ──────────────────────────────────────────────────────── */}
      {currentChunk && (
        <div
          style={{
            position: "absolute",
            bottom: 112,
            left: 0,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "0 80px",
            boxSizing: "border-box",
            transform: `scale(${captionScale})`,
            zIndex: 40,
          }}
        >
          <div
            style={{
              background: "rgba(3, 7, 18, 0.82)",
              backdropFilter: "blur(14px)",
              padding: "14px 44px",
              borderRadius: 24,
              border: "1px solid rgba(255, 255, 255, 0.2)",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.85)",
              display: "flex",
              gap: 16,
              alignItems: "center",
            }}
          >
            {currentChunk.words.map((w, i) => {
              const isHl =
                highlightSet.has(clean(w.word)) || /\d/.test(w.word);
              return (
                <span
                  key={i}
                  style={{
                    fontFamily: FONT_STACK,
                    fontSize: 48,
                    fontWeight: 950,
                    letterSpacing: "0.02em",
                    color: isHl ? "#F59E0B" : "#FFFFFF",
                    textShadow: isHl
                      ? "0 0 25px rgba(245, 158, 11, 0.9), 0 2px 8px #000"
                      : "0 2px 10px rgba(0,0,0,0.9)",
                  }}
                >
                  {w.word}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* ──────────────────────────────────────────────────────── */}
      {/* GRAND CLIMAX TRIBUTE CARD (Frames 4650 to End)          */}
      {/* ──────────────────────────────────────────────────────── */}
      {frame >= 4650 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
            opacity: Math.min(1, (frame - 4650) / 18),
            background:
              "radial-gradient(circle at 50% 50%, rgba(5,10,24,0.3) 0%, rgba(3,7,18,0.75) 100%)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              background: "rgba(10, 16, 32, 0.92)",
              backdropFilter: "blur(20px)",
              border: "2px solid rgba(245, 158, 11, 0.7)",
              borderRadius: 36,
              padding: "48px 84px",
              boxShadow:
                "0 20px 60px rgba(0,0,0,0.9), 0 0 50px rgba(245, 158, 11, 0.45)",
              maxWidth: 1200,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: FONT_STACK,
                fontSize: 26,
                fontWeight: 800,
                color: "#93C5FD",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              NOVEMBER 19 • INTERNATIONAL MEN'S DAY
            </div>
            <div
              style={{
                fontFamily: FONT_STACK,
                fontSize: 64,
                fontWeight: 950,
                color: "#F59E0B",
                letterSpacing: "0.04em",
                textShadow: "0 0 35px rgba(245, 158, 11, 0.8)",
                marginBottom: 20,
              }}
            >
              HAPPY INTERNATIONAL MEN'S DAY 🌟
            </div>
            <div
              style={{
                fontFamily: FONT_STACK,
                fontSize: 32,
                fontWeight: 600,
                color: "#F8FAFC",
                lineHeight: 1.5,
                maxWidth: 950,
              }}
            >
              To every boy learning courage, every youth fighting silent battles,
              and every father standing strong in the storm:
              <br />
              <span style={{ color: "#38BDF8", fontWeight: 800 }}>
                We see your sweat. We see your sacrifices. And we honor your heart.
              </span>
              <br />
              <span style={{ fontSize: 26, color: "#CBD5E1" }}>
                You don't have to carry the whole world alone. ❤️
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Dramatic scene cut flash */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#FFFFFF",
            opacity: flashOpacity * 0.45,
            zIndex: 100,
          }}
        />
      )}
    </AbsoluteFill>
  );
};
