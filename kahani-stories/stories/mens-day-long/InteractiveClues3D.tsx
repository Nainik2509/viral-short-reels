import React, { useMemo } from "react";
import * as THREE from "three";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { glassMat, sphereG } from "../../src/three/gfx";
import { ACT_BOUNDARIES } from "./acts";

export interface ClueInfo {
  number: string;
  title: string;
  observation: string;
  metric: string;
  status: string;
  themeColor: string;
  accentColor: string;
}

export const CLUES_DATABASE: Record<number, ClueInfo> = {
  1: {
    number: "01",
    title: "THE LAST SIMPLE HEALING",
    observation: "When a mother's kiss and a band-aid could cure every wound in the universe.",
    metric: "INNOCENCE: 100% • INVISIBLE LOAD: 0%",
    status: "STATUS: PURE CAREFREE BOYHOOD",
    themeColor: "#38bdf8", // Sky Cyan
    accentColor: "#22c55e",
  },
  2: {
    number: "02",
    title: "THE UNNOTICED CROSSING",
    observation: "The 3:15 AM desk where he stopped asking for help and began trying to be the help.",
    metric: "FIRST UNCOMPLAINED FAILURE • DREAMS AT STAKE",
    status: "STATUS: BURDEN OF EXPECTATION ENGAGED",
    themeColor: "#f59e0b", // Amber
    accentColor: "#fbbf24",
  },
  3: {
    number: "03",
    title: "THE UNSPOKEN ARITHMETIC",
    observation: "4 years in the same worn shoes so his daughter has brand new sneakers for school.",
    metric: "FAMILY GIFTS: 100% • SELF EXPENDITURE: $0.00",
    status: "STATUS: SILENT PROVIDER ACTIVE",
    themeColor: "#ea580c", // High Orange
    accentColor: "#f97316",
  },
  4: {
    number: "04",
    title: "THE HUMAN SHOCK ABSORBER",
    observation: "Absorbing 100% of financial and career storms so home stays a warm sanctuary.",
    metric: "SHIELD INTEGRITY: 100% • FAMILY STRESS: 0%",
    status: "STATUS: DEFENDING AGAINST THE STORM",
    themeColor: "#dc2626", // Critical Red
    accentColor: "#ef4444",
  },
  5: {
    number: "05",
    title: "THE LIVING MONUMENT",
    observation: "He never asked for a statue. His monument is walking, laughing, and living right before him.",
    metric: "LEGACY SECURED • GENERATIONS PROTECTED: 3",
    status: "STATUS: MISSION ACCOMPLISHED WITH HONOR",
    themeColor: "#10b981", // Emerald Green
    accentColor: "#34d399",
  },
  6: {
    number: "06",
    title: "HONOR TO EVERY SILENT HERO",
    observation: "To the boys learning courage, providers wearing worn shoes, and grandfathers who built tomorrow.",
    metric: "TODAY WE SEE YOUR SWEAT • WE HONOR YOUR HEART",
    status: "STATUS: HAPPY INTERNATIONAL MEN'S DAY",
    themeColor: "#fbbf24", // Radiant Gold
    accentColor: "#fef08a",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// 3D HOLOGRAPHIC TACTILE CLUE CARD & INSPECTION RING
// Hovering in 3D scene with pulsing sonar rings and forensic callouts
// ─────────────────────────────────────────────────────────────────────────────
export const InteractiveClue3D: React.FC<{
  clueId: number;
  position?: [number, number, number];
  targetPoint?: [number, number, number]; // World point the pin points to
  rotation?: [number, number, number];
  scale?: number;
}> = ({
  clueId,
  position = [-1.4, 1.8, 1.0],
  targetPoint = [-1.4, 0.4, 1.0],
  rotation = [0, 0.25, 0],
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clue = CLUES_DATABASE[clueId] || CLUES_DATABASE[1];

  // Gentle floating bob in 3D
  const floatBob = Math.sin(frame * 0.08) * 0.05;

  // Spring entrance pop
  const actStartFrames: Record<number, number> = {
    1: 0,
    2: ACT_BOUNDARIES.act2_start,
    3: ACT_BOUNDARIES.act3_start,
    4: ACT_BOUNDARIES.act4_start,
    5: ACT_BOUNDARIES.act5_start,
    6: ACT_BOUNDARIES.act6_start,
  };
  const startF = actStartFrames[clueId] || 0;
  const rel = Math.max(0, frame - startF);
  const popScale = spring({ frame: rel, fps, config: { damping: 12, stiffness: 90 } });

  // Pulsing Sonar Ring at target point
  const sonarPhase = (frame * 0.04) % 1;
  const sonarRadius = 0.1 + sonarPhase * 0.35;
  const sonarOpacity = Math.max(0, 0.8 - sonarPhase * 0.8);

  // Canvas texture for the holographic forensic card
  const cardTexture = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 640;
    cv.height = 340;
    const ctx = cv.getContext("2d");
    if (!ctx) return null;

    // Dark semi-transparent card background with rounded corners
    ctx.fillStyle = "#030712";
    ctx.beginPath();
    ctx.roundRect(8, 8, 624, 324, 20);
    ctx.fill();

    // High-tech accent border
    ctx.strokeStyle = clue.themeColor;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Corner decorative targeting brackets
    const bLen = 28;
    ctx.lineWidth = 6;
    ctx.strokeStyle = clue.accentColor;
    // Top-left
    ctx.beginPath();
    ctx.moveTo(8, 8 + bLen);
    ctx.lineTo(8, 8);
    ctx.lineTo(8 + bLen, 8);
    ctx.stroke();
    // Top-right
    ctx.beginPath();
    ctx.moveTo(632 - bLen, 8);
    ctx.lineTo(632, 8);
    ctx.lineTo(632, 8 + bLen);
    ctx.stroke();
    // Bottom-left
    ctx.beginPath();
    ctx.moveTo(8, 332 - bLen);
    ctx.lineTo(8, 332);
    ctx.lineTo(8 + bLen, 332);
    ctx.stroke();
    // Bottom-right
    ctx.beginPath();
    ctx.moveTo(632 - bLen, 332);
    ctx.lineTo(632, 332);
    ctx.lineTo(632, 332 - bLen);
    ctx.stroke();

    // Clue Badge Header
    ctx.fillStyle = clue.themeColor;
    ctx.beginPath();
    ctx.roundRect(28, 26, 210, 40, 10);
    ctx.fill();

    ctx.fillStyle = "#030712";
    ctx.font = "bold 20px monospace";
    ctx.fillText(`🔍 EVIDENCE CLUE #${clue.number}`, 38, 54);

    // Title
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 28px sans-serif";
    ctx.fillText(clue.title, 28, 105);

    // Forensic Observation Text (Wrap if needed)
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "20px sans-serif";
    ctx.fillText(clue.observation.slice(0, 48), 28, 150);
    if (clue.observation.length > 48) {
      ctx.fillText(clue.observation.slice(48, 100), 28, 180);
    }

    // Metric Bar Background
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.roundRect(28, 215, 584, 42, 8);
    ctx.fill();

    ctx.fillStyle = clue.accentColor;
    ctx.font = "bold 17px monospace";
    ctx.fillText(`📊 ${clue.metric}`, 40, 243);

    // Status Footer
    ctx.fillStyle = clue.themeColor;
    ctx.font = "bold 16px monospace";
    ctx.fillText(`● ${clue.status}`, 28, 298);

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [clue]);

  return (
    <group position={position} rotation={rotation} scale={scale * popScale}>
      {/* Floating 3D Holographic Card Mesh */}
      <group position={[0, floatBob, 0]}>
        {/* Card Body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.65, 0.9, 0.04]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.2} />
        </mesh>
        {/* Printed Front Face */}
        <mesh position={[0, 0, 0.022]}>
          <planeGeometry args={[1.6, 0.86]} />
          {cardTexture ? (
            <meshBasicMaterial map={cardTexture} />
          ) : (
            <meshStandardMaterial color="#020617" />
          )}
        </mesh>
        {/* Glass Outer Bevel */}
        <mesh position={[0, 0, 0.03]} material={glassMat(clue.themeColor, 0.2)}>
          <boxGeometry args={[1.66, 0.91, 0.01]} />
        </mesh>

        {/* Pulsing Corner Indicator LED */}
        <mesh position={[0.74, 0.36, 0.035]} geometry={sphereG()} scale={0.03}>
          <meshBasicMaterial color={clue.accentColor} />
        </mesh>
      </group>

      {/* Holographic Glowing Connector Line to Ground Target */}
      {targetPoint && (
        <group position={[0, floatBob - 0.45, 0]}>
          {/* Vertical connecting cyber-wire */}
          <mesh position={[0, (targetPoint[1] - (position[1] + floatBob - 0.45)) / 2, 0]}>
            <cylinderGeometry
              args={[
                0.006,
                0.006,
                Math.abs(targetPoint[1] - (position[1] + floatBob - 0.45)),
                8,
              ]}
            />
            <meshBasicMaterial color={clue.themeColor} transparent opacity={0.65} />
          </mesh>
        </group>
      )}

      {/* Ground / Target Inspection Point with Sonar Pulsing Ring */}
      {targetPoint && (
        <group position={[targetPoint[0] - position[0], targetPoint[1] - position[1], targetPoint[2] - position[2]]}>
          {/* Center Target Dot */}
          <mesh position={[0, 0.02, 0]} geometry={sphereG()} scale={0.04}>
            <meshBasicMaterial color={clue.accentColor} />
          </mesh>
          {/* Animated Expanding Sonar Ring */}
          <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[sonarRadius * 0.9, sonarRadius, 32]} />
            <meshBasicMaterial color={clue.themeColor} transparent opacity={sonarOpacity} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}
    </group>
  );
};
