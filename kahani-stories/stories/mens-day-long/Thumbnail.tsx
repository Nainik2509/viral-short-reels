import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { FONT_STACK } from "../../src/lib/constants";

export const MensDayLongThumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. REAL CINEMATIC MOVIE BACKGROUND (Sunset Horizon)     */}
      {/* ──────────────────────────────────────────────────────── */}
      <img
        src={staticFile("cinematic/act6_family_silhouette.jpg")}
        alt="Cinematic Sunset Silhouette"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: "scale(1.05)",
        }}
      />

      {/* Cinematic Golden Light Leak from Top Right */}
      <div
        style={{
          position: "absolute",
          top: -150,
          right: -100,
          width: 950,
          height: 950,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(254,240,138,0.4) 0%, rgba(245,158,11,0.2) 40%, rgba(0,0,0,0) 75%)",
          pointerEvents: "none",
        }}
      />

      {/* Deep Cinematic Left Gradient for Supreme Text Contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(2,6,23,0.95) 0%, rgba(2,6,23,0.85) 45%, rgba(2,6,23,0.3) 78%, rgba(2,6,23,0) 100%)",
        }}
      />

      {/* ──────────────────────────────────────────────────────── */}
      {/* 2. TOP & BOTTOM 2.39:1 CINEMATIC LETTERBOX BARS          */}
      {/* ──────────────────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 70,
          backgroundColor: "#020617",
          borderBottom: "1px solid rgba(255,255,255,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 60px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#DC2626",
            }}
          />
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 15,
              fontWeight: 700,
              color: "#94A3B8",
              letterSpacing: "0.15em",
            }}
          >
            3D PIXAR / VINYL WORLD • PHYSICAL METERS & PROPS • 2.39:1
          </span>
        </div>
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 15,
            fontWeight: 700,
            color: "#F59E0B",
            letterSpacing: "0.12em",
          }}
        >
          INTERNATIONAL MEN'S DAY 2026
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 70,
          backgroundColor: "#020617",
          borderTop: "1px solid rgba(255,255,255,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 60px",
        }}
      >
        <span
          style={{
            fontFamily: "monospace",
            fontSize: 15,
            fontWeight: 700,
            color: "#64748B",
            letterSpacing: "0.12em",
          }}
        >
          DEDICATED TO EVERY MAN WHO BUILT IN SILENCE
        </span>
        <span
          style={{
            fontFamily: FONT_STACK,
            fontSize: 15,
            fontWeight: 800,
            color: "#FCD34D",
            letterSpacing: "0.1em",
          }}
        >
          ★ VIRAL MOVIE ESSAY ★
        </span>
      </div>

      {/* ──────────────────────────────────────────────────────── */}
      {/* 3. HIGH-CTR VIRAL TEXT & HEADLINE (Left Half)            */}
      {/* ──────────────────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 110,
          left: 80,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          maxWidth: 960,
          zIndex: 40,
        }}
      >
        {/* Urgent Curiosity Pill */}
        <div
          style={{
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "#DC2626",
            padding: "8px 24px",
            borderRadius: 30,
            boxShadow: "0 4px 25px rgba(220, 38, 38, 0.7)",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#FFFFFF",
            }}
          />
          <span
            style={{
              fontFamily: FONT_STACK,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.08em",
              color: "#FFFFFF",
              textTransform: "uppercase",
            }}
          >
            INTERNATIONAL MEN'S DAY SPECIAL
          </span>
        </div>

        {/* Main Hook Headline */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 90,
            fontWeight: 950,
            lineHeight: 1.05,
            color: "#FFFFFF",
            textShadow: "0 6px 30px rgba(0,0,0,0.95)",
            letterSpacing: "0.01em",
          }}
        >
          THE 5 LIVES
          <br />
          <span
            style={{
              color: "#F59E0B",
              textShadow:
                "0 0 40px rgba(245, 158, 11, 0.85), 0 4px 15px rgba(0,0,0,0.9)",
            }}
          >
            EVERY MAN LIVES 🏔️
          </span>
        </div>

        {/* Curiosity Promise */}
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 32,
            fontWeight: 700,
            color: "#E2E8F0",
            textShadow: "0 2px 12px rgba(0,0,0,0.9)",
            marginTop: 4,
          }}
        >
          Most people don't notice until Stage 4.
        </div>

        {/* Floating Quote Badge */}
        <div
          style={{
            alignSelf: "flex-start",
            marginTop: 18,
            display: "flex",
            alignItems: "center",
            gap: 14,
            background: "rgba(15, 23, 42, 0.9)",
            backdropFilter: "blur(16px)",
            padding: "14px 28px",
            borderRadius: 20,
            border: "1.5px solid rgba(245, 158, 11, 0.6)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
          }}
        >
          <span style={{ fontSize: 26 }}>🌟</span>
          <span
            style={{
              fontFamily: FONT_STACK,
              fontSize: 26,
              fontWeight: 800,
              color: "#FCD34D",
            }}
          >
            "We See Your Sacrifices. Happy Men's Day!"
          </span>
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────── */}
      {/* 4. THREE-STAGE CINEMATIC FILMSTRIP PREVIEW (Right Half)  */}
      {/* ──────────────────────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 130,
          right: 70,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          zIndex: 40,
        }}
      >
        {[
          {
            label: "STAGE 1 • INNOCENCE",
            img: "cinematic/act1_boy_running.jpg",
            border: "#38BDF8",
          },
          {
            label: "STAGE 4 • THE SHIELD",
            img: "cinematic/act4_father_child.jpg",
            border: "#DC2626",
          },
          {
            label: "STAGE 5 • THE MONUMENT",
            img: "cinematic/act5_elder_portrait.jpg",
            border: "#F59E0B",
          },
        ].map((c, i) => (
          <div
            key={i}
            style={{
              width: 320,
              height: 145,
              borderRadius: 14,
              overflow: "hidden",
              border: `2.5px solid ${c.border}`,
              boxShadow: "0 8px 24px rgba(0,0,0,0.75)",
              position: "relative",
            }}
          >
            <img
              src={staticFile(c.img)}
              alt={c.label}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                background: "rgba(2, 6, 23, 0.88)",
                padding: "4px 10px",
                fontFamily: FONT_STACK,
                fontSize: 13,
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "0.08em",
                textAlign: "center",
              }}
            >
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
