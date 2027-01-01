import React, { useMemo } from "react";
import * as THREE from "three";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { cylG, sphereG, glassMat } from "../../src/three/gfx";
import { ACT_BOUNDARIES } from "./acts";

// ─────────────────────────────────────────────────────────────────────────────
// 1. PHYSICAL 3D RESPONSIBILITY & WEIGHT GAUGE (Manometer)
// A heavy brass & chrome mechanical dial with rotating 3D needle and warning LED
// ─────────────────────────────────────────────────────────────────────────────
export const PhysicalManometer3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({ position = [2.2, 1.4, 0], rotation = [0, -0.35, 0], scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Compute needle percentage value (0 to 100) based on narrative life stages
  let targetVal = 5;
  let statusColor = "#22c55e"; // Green

  if (frame < ACT_BOUNDARIES.act2_start) {
    // Act 1: 0 - 780
    targetVal = interpolate(frame, [0, ACT_BOUNDARIES.act2_start], [4, 14], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    statusColor = "#22c55e";
  } else if (frame < ACT_BOUNDARIES.act3_start) {
    // Act 2: 780 - 1560 ("Then comes 19...")
    const rel = frame - ACT_BOUNDARIES.act2_start;
    const spr = spring({ frame: rel, fps, config: { damping: 12, stiffness: 80 } });
    targetVal = 14 + spr * 42 + Math.sin(frame * 0.15) * 1.5;
    statusColor = "#f59e0b"; // Amber
  } else if (frame < ACT_BOUNDARIES.act4_start) {
    // Act 3: 1560 - 2380 ("By 30...")
    const rel = frame - ACT_BOUNDARIES.act3_start;
    const spr = spring({ frame: rel, fps, config: { damping: 14, stiffness: 70 } });
    targetVal = 56 + spr * 28 + Math.sin(frame * 0.4) * 2.2; // Vibration under strain
    statusColor = "#ea580c"; // High Orange
  } else if (frame < ACT_BOUNDARIES.act5_start) {
    // Act 4: 2380 - 3240 ("By 40...")
    const rel = frame - ACT_BOUNDARIES.act4_start;
    const spr = spring({ frame: rel, fps, config: { damping: 10, stiffness: 90 } });
    targetVal = 84 + spr * 14 + Math.sin(frame * 0.5) * 1.8; // Quivering near 98%
    statusColor = "#dc2626"; // Critical Red
  } else if (frame < ACT_BOUNDARIES.act6_start) {
    // Act 5: 3240 - 4075 ("And then, the rush slows down...")
    targetVal = 100;
    statusColor = "#10b981"; // Golden Green
  } else {
    // Act 6: 4075 - 5000 (The Salute)
    targetVal = 100;
    statusColor = "#fbbf24"; // Radiant Gold
  }

  // Dial rotation angle (-135 deg at 0% to +135 deg at 100%)
  const minAngle = -Math.PI * 0.75;
  const maxAngle = Math.PI * 0.75;
  const needleAngle = minAngle + (targetVal / 100) * (maxAngle - minAngle);

  // Critical strobe blink in Act 4
  const isRedZone = frame >= ACT_BOUNDARIES.act4_start && frame < ACT_BOUNDARIES.act5_start;
  const strobeIntensity = isRedZone ? (Math.sin(frame * 0.8) > 0 ? 3.5 : 0.5) : 0.2;

  // Steam puff particles when pressure vents in Act 5
  const isSteamPuff = frame >= ACT_BOUNDARIES.act5_start && frame < ACT_BOUNDARIES.act5_start + 90;

  // Generate dynamic canvas texture for calibrated dial face
  const dialTexture = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 512;
    const ctx = cv.getContext("2d");
    if (!ctx) return null;

    // Dark dial background
    ctx.fillStyle = "#090d16";
    ctx.beginPath();
    ctx.arc(256, 256, 250, 0, Math.PI * 2);
    ctx.fill();

    // Metallic inner ring
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 8;
    ctx.stroke();

    // Colored gauge arc (Green -> Amber -> Red)
    // -135 deg (3*PI/4 to 9*PI/4)
    const startArc = 0.75 * Math.PI;
    const endArc = 2.25 * Math.PI;

    // Green zone (0 - 35%)
    ctx.strokeStyle = "#22c55e";
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.arc(256, 256, 210, startArc, startArc + (endArc - startArc) * 0.35);
    ctx.stroke();

    // Amber zone (35 - 75%)
    ctx.strokeStyle = "#f59e0b";
    ctx.beginPath();
    ctx.arc(256, 256, 210, startArc + (endArc - startArc) * 0.35, startArc + (endArc - startArc) * 0.75);
    ctx.stroke();

    // Red zone (75 - 100%)
    ctx.strokeStyle = "#ef4444";
    ctx.beginPath();
    ctx.arc(256, 256, 210, startArc + (endArc - startArc) * 0.75, endArc);
    ctx.stroke();

    // Calibration tick marks
    for (let i = 0; i <= 20; i++) {
      const a = startArc + (i / 20) * (endArc - startArc);
      const isMajor = i % 5 === 0;
      const r1 = isMajor ? 180 : 195;
      const r2 = 210;

      ctx.strokeStyle = isMajor ? "#ffffff" : "#94a3b8";
      ctx.lineWidth = isMajor ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1);
      ctx.lineTo(256 + Math.cos(a) * r2, 256 + Math.sin(a) * r2);
      ctx.stroke();

      if (isMajor) {
        const val = i * 5;
        const tx = 256 + Math.cos(a) * 155;
        const ty = 256 + Math.sin(a) * 155 + 6;
        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 20px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`${val}`, tx, ty);
      }
    }

    // Dial Brand Labels
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RESPONSIBILITY LOAD", 256, 310);
    ctx.fillStyle = "#64748b";
    ctx.font = "12px monospace";
    ctx.fillText("PSI x 100 • SILENT RESILIENCE", 256, 330);

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Heavy Industrial Cast Brass / Gunmetal Bezel Casing */}
      <mesh position={[0, 0, -0.05]} geometry={cylG(0.65, 0.65, 0.12, 32)} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Outer Polished Brass Beveled Ring */}
      <mesh position={[0, 0, 0.01]} geometry={cylG(0.66, 0.68, 0.04, 32)} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Printed Dial Face */}
      <mesh position={[0, 0, 0.025]}>
        <circleGeometry args={[0.62, 32]} />
        {dialTexture ? (
          <meshBasicMaterial map={dialTexture} />
        ) : (
          <meshStandardMaterial color="#0f172a" />
        )}
      </mesh>

      {/* Dynamic Physical 3D Needle */}
      <group position={[0, 0, 0.035]} rotation={[0, 0, -needleAngle]}>
        {/* Tapered Red Steel Pointer */}
        <mesh position={[0, 0.22, 0]}>
          <boxGeometry args={[0.022, 0.44, 0.01]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.8} roughness={0.2} />
        </mesh>
        {/* Needle Tip Arrow */}
        <mesh position={[0, 0.45, 0]} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[0.035, 0.07, 3]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.0} />
        </mesh>
        {/* Brass Counterweight on bottom */}
        <mesh position={[0, -0.08, 0]}>
          <boxGeometry args={[0.045, 0.12, 0.014]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Center Cap Nut */}
        <mesh position={[0, 0, 0.015]} geometry={sphereG()} scale={0.06}>
          <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Overpressure Warning Strobe LED */}
      <group position={[0, 0.42, 0.04]}>
        <mesh geometry={sphereG()} scale={0.045}>
          <meshStandardMaterial
            color="#ffffff"
            emissive={isRedZone ? "#dc2626" : "#475569"}
            emissiveIntensity={strobeIntensity}
            toneMapped={false}
          />
        </mesh>
        {isRedZone && (
          <pointLight color="#ef4444" intensity={strobeIntensity * 2} distance={1.2} decay={2} />
        )}
      </group>

      {/* Curved Protective Glass Lens */}
      <mesh position={[0, 0, 0.05]} material={glassMat("#e2e8f0", 0.22)}>
        <sphereGeometry args={[0.68, 24, 16, 0, Math.PI * 2, 0, 0.5]} />
      </mesh>

      {/* Steam Relief Vent Tube on top */}
      <group position={[0, 0.68, -0.05]}>
        <mesh geometry={cylG(0.04, 0.04, 0.14, 12)}>
          <meshStandardMaterial color="#64748b" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Steam Puffs when pressure vents */}
        {isSteamPuff && (
          <group position={[0, 0.15, 0]}>
            {[0, 1, 2, 3].map((i) => {
              const rel = (frame - ACT_BOUNDARIES.act5_start + i * 8) % 40;
              const puffY = rel * 0.018;
              const puffScale = 0.04 + rel * 0.005;
              const puffOpacity = Math.max(0, 0.6 - rel * 0.015);
              return (
                <mesh key={i} position={[Math.sin(rel * 0.3) * 0.03, puffY, 0]} geometry={sphereG()} scale={puffScale}>
                  <meshBasicMaterial color="#ffffff" transparent opacity={puffOpacity} />
                </mesh>
              );
            })}
          </group>
        )}
      </group>

      {/* Lower Physical Mounting Bracket */}
      <mesh position={[0, -0.68, -0.05]} geometry={cylG(0.05, 0.06, 0.18, 12)}>
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Floating Status Readout Plaque below gauge */}
      <group position={[0, -0.88, 0.02]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.1, 0.18, 0.02]} />
          <meshStandardMaterial color="#020617" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[1.06, 0.14]} />
          <meshBasicMaterial color={statusColor} />
        </mesh>
      </group>
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. MECHANICAL LIFE STAGE ODOMETER / DRUM COUNTER (3D Physical Roller)
// Mechanically rolls to show: AGE 07 -> AGE 19 -> AGE 30 -> AGE 42 -> AGE 70
// ─────────────────────────────────────────────────────────────────────────────
export const LifeStageOdometer3D: React.FC<{
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
}> = ({ position = [-2.2, 1.4, 0], rotation = [0, 0.35, 0], scale = 1.0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Determine stage and transition rotation
  let stageLabel = "STAGE 01 • AGE 07";
  let subLabel = "BOYHOOD & CAREFREE DREAMS";
  let rollAngle = 0;

  if (frame < ACT_BOUNDARIES.act2_start) {
    stageLabel = "STAGE 01 • AGE 07";
    subLabel = "BOYHOOD • SCRAPED KNEES";
    rollAngle = 0;
  } else if (frame < ACT_BOUNDARIES.act3_start) {
    stageLabel = "STAGE 02 • AGE 19";
    subLabel = "CRUCIBLE • MIDNIGHT DESK";
    const rel = frame - ACT_BOUNDARIES.act2_start;
    const spr = spring({ frame: rel, fps, config: { damping: 14, stiffness: 80 } });
    rollAngle = spr * (Math.PI * 0.4);
  } else if (frame < ACT_BOUNDARIES.act4_start) {
    stageLabel = "STAGE 03 • AGE 30";
    subLabel = "PROVIDER • UNSEEN TRADE-OFFS";
    const rel = frame - ACT_BOUNDARIES.act3_start;
    const spr = spring({ frame: rel, fps, config: { damping: 14, stiffness: 80 } });
    rollAngle = Math.PI * 0.4 + spr * (Math.PI * 0.4);
  } else if (frame < ACT_BOUNDARIES.act5_start) {
    stageLabel = "STAGE 04 • AGE 42";
    subLabel = "THE SHIELD • STORM DEFENSE";
    const rel = frame - ACT_BOUNDARIES.act4_start;
    const spr = spring({ frame: rel, fps, config: { damping: 14, stiffness: 80 } });
    rollAngle = Math.PI * 0.8 + spr * (Math.PI * 0.4);
  } else if (frame < ACT_BOUNDARIES.act6_start) {
    stageLabel = "STAGE 05 • AGE 70";
    subLabel = "PORCH OF PEACE • LIVING LEGACY";
    const rel = frame - ACT_BOUNDARIES.act5_start;
    const spr = spring({ frame: rel, fps, config: { damping: 14, stiffness: 80 } });
    rollAngle = Math.PI * 1.2 + spr * (Math.PI * 0.4);
  } else {
    stageLabel = "GLOBAL SALUTE • HERO";
    subLabel = "HAPPY INTERNATIONAL MEN'S DAY";
    const rel = frame - ACT_BOUNDARIES.act6_start;
    const spr = spring({ frame: rel, fps, config: { damping: 14, stiffness: 80 } });
    rollAngle = Math.PI * 1.6 + spr * (Math.PI * 0.4);
  }

  // Draw mechanical drum texture
  const drumTex = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 256;
    const ctx = cv.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = "#facc15";
    ctx.font = "bold 38px monospace";
    ctx.textAlign = "center";
    ctx.fillText(stageLabel, 256, 105);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(subLabel, 256, 175);

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [stageLabel, subLabel]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Heavy Steel Counter Enclosure Box */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 0.72, 0.28]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Brass Corner Bolts */}
      {[
        [-0.68, 0.3],
        [0.68, 0.3],
        [-0.68, -0.3],
        [0.68, -0.3],
      ].map(([bx, by], i) => (
        <mesh key={i} position={[bx, by, 0.145]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.02, 6]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Internal Cutout Window */}
      <mesh position={[0, 0, 0.12]}>
        <boxGeometry args={[1.28, 0.5, 0.08]} />
        <meshStandardMaterial color="#090d16" roughness={0.8} />
      </mesh>

      {/* Mechanical Spinning Number Drum */}
      <group position={[0, 0, 0.1]} rotation={[rollAngle, 0, 0]}>
        <mesh geometry={cylG(0.22, 0.22, 1.22, 24)} rotation={[0, 0, Math.PI / 2]}>
          {drumTex ? (
            <meshBasicMaterial map={drumTex} />
          ) : (
            <meshStandardMaterial color="#f59e0b" />
          )}
        </mesh>
      </group>

      {/* Protective Glass Cover */}
      <mesh position={[0, 0, 0.15]} material={glassMat("#93c5fd", 0.25)}>
        <boxGeometry args={[1.3, 0.52, 0.01]} />
      </mesh>

      {/* Top Warning Strip */}
      <mesh position={[0, 0.39, 0]}>
        <boxGeometry args={[1.4, 0.06, 0.22]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
};
