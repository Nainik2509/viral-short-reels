import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Stage } from "../../src/three/Stage";
import { lightTrack } from "../../src/three/look";
import { FONT_STACK } from "../../src/lib/constants";
import {
  BoyPlaygroundSet,
  YouthCrucibleSet,
  ProviderCitySet,
  FatherShieldSet,
  ElderPorchSet,
  GrandTributeSet,
} from "./Sets3D";
import { SHOTS, KICKS, LIGHT_KEYS, TOTAL_FRAMES } from "./shots";
import { ACT_BOUNDARIES } from "./acts";

export const PixarVinylWorld: React.FC = () => {
  const frame = useCurrentFrame();

  // Evaluate lighting rig for current frame
  const rig = lightTrack(LIGHT_KEYS, frame);

  // Current Act metadata for cinematic HUD
  let actTitle = "ACT I • BOYHOOD (AGE 7)";
  let actSubtitle = "When scraped knees were his only scars";

  if (frame < ACT_BOUNDARIES.act2_start) {
    actTitle = "ACT I • BOYHOOD (AGE 7)";
    actSubtitle = "Carefree dreams & cardboard spaceships";
  } else if (frame < ACT_BOUNDARIES.act3_start) {
    actTitle = "ACT II • THE CRUCIBLE (AGE 19)";
    actSubtitle = "Midnight study lamps & the burden of dreams";
  } else if (frame < ACT_BOUNDARIES.act4_start) {
    actTitle = "ACT III • THE SILENT PROVIDER (AGE 30)";
    actSubtitle = "Four years in worn shoes so family smiles";
  } else if (frame < ACT_BOUNDARIES.act5_start) {
    actTitle = "ACT IV • THE SHIELD (AGE 42)";
    actSubtitle = "Absorbing the storm so home stays warm";
  } else if (frame < ACT_BOUNDARIES.act6_start) {
    actTitle = "ACT V • THE LIVING MONUMENT (AGE 70)";
    actSubtitle = "A family loved, protected, and safe";
  } else {
    actTitle = "ACT VI • THE SALUTE & TRIBUTE";
    actSubtitle = "Happy International Men's Day";
  }

  // Format real-time SMPTE timecode (HH:MM:SS:FF)
  const totalSeconds = Math.floor(frame / 30);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const frames = frame % 30;
  const timecode = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617", overflow: "hidden" }}>
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. THREE.JS 3D STAGE (PIXAR/VINYL STYLIZED SETS & CAST)  */}
      {/* ──────────────────────────────────────────────────────── */}
      <Stage
        shots={SHOTS}
        kicks={KICKS}
        total={TOTAL_FRAMES}
        rig={rig}
        vignette={0.42}
        dof={1}
        bokehScale={1.15}
        shadowSize={10}
      >
        {frame < ACT_BOUNDARIES.act2_start && <BoyPlaygroundSet frame={frame} />}
        {frame >= ACT_BOUNDARIES.act2_start && frame < ACT_BOUNDARIES.act3_start && (
          <YouthCrucibleSet frame={frame} />
        )}
        {frame >= ACT_BOUNDARIES.act3_start && frame < ACT_BOUNDARIES.act4_start && (
          <ProviderCitySet frame={frame} />
        )}
        {frame >= ACT_BOUNDARIES.act4_start && frame < ACT_BOUNDARIES.act5_start && (
          <FatherShieldSet frame={frame} />
        )}
        {frame >= ACT_BOUNDARIES.act5_start && frame < ACT_BOUNDARIES.act6_start && (
          <ElderPorchSet frame={frame} />
        )}
        {frame >= ACT_BOUNDARIES.act6_start && <GrandTributeSet frame={frame} />}
      </Stage>

      {/* ──────────────────────────────────────────────────────── */}
      {/* 2. 2.39:1 CINEMASCOPE ANAMORPHIC BARS & FILM HUD         */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* Top Anamorphic Cinema Bar (90px height) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 90,
          backgroundColor: "#000000",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 64px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          fontFamily: FONT_STACK,
        }}
      >
        {/* Left: Film Slate Info */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 12px",
              borderRadius: 6,
              backgroundColor: "rgba(239, 68, 68, 0.2)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: "#ef4444",
                boxShadow: "0 0 10px #ef4444",
              }}
            />
            <span style={{ fontSize: 13, fontWeight: 900, color: "#fca5a5", letterSpacing: 2 }}>
              REC ● 3D PIXAR VINYL
            </span>
          </div>

          <span style={{ fontSize: 13, fontWeight: 700, color: "#94a3b8", letterSpacing: 1.5 }}>
            PHYSICAL PROPS & METERS • 2.39:1 CINEMA • 30 FPS
          </span>
        </div>

        {/* Center: Current Life Stage Indicator */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: "#facc15", letterSpacing: 3 }}>
            {actTitle}
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#94a3b8", letterSpacing: 1 }}>
            {actSubtitle}
          </div>
        </div>

        {/* Right: Rolling SMPTE Timecode */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              padding: "4px 14px",
              borderRadius: 6,
              backgroundColor: "rgba(15, 23, 42, 0.8)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              fontFamily: "monospace",
              fontSize: 16,
              fontWeight: 800,
              color: "#38bdf8",
              letterSpacing: 2,
            }}
          >
            {timecode}
          </div>
        </div>
      </div>

      {/* Bottom Anamorphic Cinema Bar (90px height) */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 90,
          backgroundColor: "#000000",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 64px",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          fontFamily: FONT_STACK,
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b", letterSpacing: 1.5 }}>
          INTERNATIONAL MEN'S DAY SPECIAL • THE 5 LIVES EVERY MAN LIVES
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#22c55e" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: 1 }}>
              THREE.JS PROCEDURAL 3D
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#38bdf8" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: 1 }}>
              PHYSICAL METERS ACTIVE
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#f59e0b" }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: 1 }}>
              INTERACTIVE FORENSIC CLUES
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
