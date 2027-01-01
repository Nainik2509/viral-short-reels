import React, { useMemo } from "react";
import * as THREE from "three";
import {
  Sun,
  Cloud,
  Tree,
  LightShaft,
  Confetti,
  Room,
  Window,
  Clock,
  Shelf,
} from "../../src/three/World";
import { Character, type CharacterSpec } from "../../src/three/Character";
import { FACES } from "../../src/three/face";
import { planeG, rboxG } from "../../src/three/gfx";
import {
  grassTex,
  woodPlanksTex,
  brickWallTex,
  roadAsphaltTex,
  sidewalkTex,
  windowWarmGlowTex,
} from "../../src/three/paint";
import {
  CardboardSpaceshipProp,
  CrucibleStudyProps,
  ProviderStoreDisplayProps,
  ShieldLivingRoomProps,
  ElderPorchProps,
  GrandMensDayMonument,
  RealisticPersonCard,
} from "./RealisticProps";
import { PhysicalManometer3D, LifeStageOdometer3D } from "./PhysicalMeters3D";
import { InteractiveClue3D } from "./InteractiveClues3D";

// ─────────────────────────────────────────────────────────────────────────────
// CHARACTER SPECIFICATIONS (3D PIXAR / VINYL STYLIZED FIGURES)
// ─────────────────────────────────────────────────────────────────────────────

/** Stage 1: Playful Boyhood (Age 7) */
export const boySpec: CharacterSpec = {
  skin: "#ffdfba",
  hair: "#78350f",
  hairStyle: "swoop",
  top: "#3b82f6", // Blue tee
  topStyle: "tee",
  sleeves: "short",
  bottom: "#2563eb", // Shorts
  bottomStyle: "shorts",
  shoes: "#dc2626", // Red sneakers
  height: 0.65, // Child proportions
  headScale: 1.25,
  blush: "#fca5a5",
};

/** Stage 2: The Crucible & Studies (Age 19) */
export const youthSpec: CharacterSpec = {
  skin: "#ffe2c2",
  hair: "#1e1b2e",
  hairStyle: "short",
  top: "#334155", // Charcoal hoodie
  topStyle: "sweater",
  sleeves: "long",
  bottom: "#1e293b", // Dark jeans
  bottomStyle: "pants",
  shoes: "#64748b", // Worn sneakers
  height: 0.98,
  headScale: 1.05,
  glasses: "#0f172a", // Black rectangular spectacles
};

/** Stage 3: The Silent Provider (Age 30) */
export const providerSpec: CharacterSpec = {
  skin: "#f5d0a9",
  hair: "#292524",
  hairStyle: "short",
  top: "#bae6fd", // Sky blue formal shirt
  topStyle: "shirt",
  sleeves: "long",
  bottom: "#334155", // Charcoal dress pants
  bottomStyle: "pants",
  shoes: "#78350f", // Scuffed brown leather shoes
  height: 1.02,
  headScale: 1.0,
  beard: "stubble", // Subtle 5 o'clock shadow
};

/** Stage 4: The Shield / Fatherhood (Age 42) */
export const fatherSpec: CharacterSpec = {
  skin: "#f5d0a9",
  hair: "#1c1917",
  hairStyle: "short",
  top: "#1e3a8a", // Deep navy crewneck knit sweater
  topStyle: "sweater",
  sleeves: "long",
  bottom: "#1e293b", // Sturdy denim jeans
  bottomStyle: "pants",
  shoes: "#451a03", // Sturdy dark boots
  height: 1.08,
  build: 1.15, // Broad protective build
  headScale: 1.0,
  beard: "stubble",
};

/** Toddler on Father's Shoulders */
export const toddlerSpec: CharacterSpec = {
  skin: "#ffdfba",
  hair: "#b45309",
  hairStyle: "curly",
  top: "#facc15", // Sunny yellow tee
  topStyle: "tee",
  sleeves: "short",
  bottom: "#3b82f6",
  bottomStyle: "shorts",
  shoes: "#ef4444",
  height: 0.44,
  headScale: 1.35,
  blush: "#fca5a5",
};

/** Stage 5: The Porch of Peace (Age 70 Elder) */
export const elderSpec: CharacterSpec = {
  skin: "#fce7d2",
  hair: "#e2e8f0", // Silver hair
  hairStyle: "short",
  top: "#e7e5e4", // Warm oatmeal cardigan
  topStyle: "sweater",
  sleeves: "long",
  bottom: "#57534e", // Comfortable brown slacks
  bottomStyle: "pants",
  shoes: "#78716c", // Soft slippers
  height: 0.96,
  headScale: 1.05,
  glasses: "#d97706", // Gold reading glasses
};

// ─────────────────────────────────────────────────────────────────────────────
// HELD PROPS (In character hands)
// ─────────────────────────────────────────────────────────────────────────────

const HeldPaperAirplane: React.FC = () => (
  <group scale={0.55} position={[0, -0.05, 0.1]} rotation={[0.2, 0.4, 0]}>
    <mesh>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={6}
          args={[
            new Float32Array([
              0, 0, 0.35, -0.28, 0.04, -0.28, 0, 0, -0.15,
              0, 0, 0.35, 0.28, 0.04, -0.28, 0, 0, -0.15,
            ]),
            3,
          ]}
        />
      </bufferGeometry>
      <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} roughness={0.3} />
    </mesh>
  </group>
);

const HeldGiftBox: React.FC = () => (
  <group scale={0.42} position={[0, -0.18, 0]}>
    <mesh geometry={rboxG(0.44, 0.44, 0.44, 0.02)}>
      <meshStandardMaterial color="#ec4899" roughness={0.4} />
    </mesh>
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[0.46, 0.46, 0.09]} />
      <meshStandardMaterial color="#facc15" roughness={0.3} metalness={0.4} />
    </mesh>
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[0.09, 0.46, 0.46]} />
      <meshStandardMaterial color="#facc15" roughness={0.3} metalness={0.4} />
    </mesh>
  </group>
);

const HeldShoppingBag: React.FC = () => (
  <group scale={0.38} position={[0, -0.25, 0]}>
    <mesh geometry={rboxG(0.46, 0.54, 0.26, 0.02)}>
      <meshStandardMaterial color="#f59e0b" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[0.13, 0.016, 8, 20, Math.PI]} />
      <meshStandardMaterial color="#1e293b" roughness={0.5} />
    </mesh>
  </group>
);

const HeldCoffeeMug: React.FC = () => (
  <group scale={0.28} position={[0, -0.06, 0.05]}>
    <mesh>
      <cylinderGeometry args={[0.2, 0.17, 0.35, 16]} />
      <meshStandardMaterial color="#0284c7" roughness={0.3} />
    </mesh>
    <mesh position={[0.22, 0, 0]}>
      <torusGeometry args={[0.1, 0.022, 8, 16]} />
      <meshStandardMaterial color="#0284c7" roughness={0.3} />
    </mesh>
  </group>
);

// ─────────────────────────────────────────────────────────────────────────────
// 1. SET: CHILDHOOD PLAYGROUND & MEADOW (Stage 1: Age 7 • Frames 0 - 780)
// ─────────────────────────────────────────────────────────────────────────────
export const BoyPlaygroundSet: React.FC<{ frame: number }> = ({ frame }) => {
  // Gliding paper airplane flight path
  const planeX = Math.sin(frame * 0.045) * 3.2 + 1.2;
  const planeY = 2.6 + Math.cos(frame * 0.055) * 0.45;
  const planeZ = 1.6 - (frame % 180) * 0.06;

  // Running boy movement along X
  const boyRunX = Math.sin(frame * 0.03) * 1.5 - 0.2;
  const boyGait = frame * 0.22;

  // Swing set gentle sway
  const swingAngle = Math.sin(frame * 0.06) * 0.16;

  const grassTexture = useMemo(() => {
    const t = grassTex();
    t.repeat.set(8, 8);
    t.needsUpdate = true;
    return t;
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Summer Morning Sun & Clouds */}
      <Sun color="#fef08a" size={8} p={[12, 16, -26]} />
      <Cloud p={[-8 + Math.sin(frame * 0.01) * 2, 12, -18]} size={1.6} speed={0.12} />
      <Cloud p={[8 + Math.cos(frame * 0.01) * 2, 14, -22]} size={1.9} speed={0.08} />

      {/* Textured Lush Playground Lawn */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial map={grassTexture} roughness={0.8} />
      </mesh>

      {/* 3D Paper Airplane soaring in the air with trailing ribbon */}
      <group position={[planeX, planeY, planeZ]} rotation={[0.22, -0.38, 0.18]}>
        <mesh>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={6}
              args={[
                new Float32Array([
                  0, 0, 0.45, -0.35, 0.05, -0.35, 0, 0, -0.2,
                  0, 0, 0.45, 0.35, 0.05, -0.35, 0, 0, -0.2,
                ]),
                3,
              ]}
            />
          </bufferGeometry>
          <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.04, 0]}>
          <boxGeometry args={[0.02, 0.08, 0.7]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.4} />
        </mesh>
      </group>

      {/* Swaying Wooden Playground Swing Set */}
      <group position={[-3.6, 0, -4]}>
        <mesh position={[-1.2, 1.4, 0.4]} rotation={[0.22, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.07, 3.0, 12]} />
          <meshStandardMaterial color="#854d0e" roughness={0.7} />
        </mesh>
        <mesh position={[-1.2, 1.4, -0.4]} rotation={[-0.22, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.07, 3.0, 12]} />
          <meshStandardMaterial color="#854d0e" roughness={0.7} />
        </mesh>
        <mesh position={[1.2, 1.4, 0.4]} rotation={[0.22, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.07, 3.0, 12]} />
          <meshStandardMaterial color="#854d0e" roughness={0.7} />
        </mesh>
        <mesh position={[1.2, 1.4, -0.4]} rotation={[-0.22, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.07, 3.0, 12]} />
          <meshStandardMaterial color="#854d0e" roughness={0.7} />
        </mesh>
        <mesh position={[0, 2.7, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 2.8, 16]} />
          <meshStandardMaterial color="#713f12" roughness={0.6} />
        </mesh>
        <group position={[0, 2.7, 0]} rotation={[swingAngle, 0, 0]}>
          <mesh position={[-0.35, -1.0, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 2.0, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0.35, -1.0, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 2.0, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -2.0, 0]}>
            <boxGeometry args={[0.85, 0.05, 0.28]} />
            <meshStandardMaterial color="#a16207" roughness={0.7} />
          </mesh>
        </group>
      </group>

      {/* Cardboard Box Spaceship Prop with Drawn Controls ("intergalactic spaceship") */}
      <CardboardSpaceshipProp position={[2.4, 0, -1.0]} rotation={[0, -0.45, 0]} />

      {/* Playground Trees */}
      <Tree p={[-7, 0, -8]} size={1.5} seed={2} leaf="#22c55e" />
      <Tree p={[7, 0, -9]} size={1.6} seed={3} leaf="#16a34a" />
      <Tree p={[11, 0, -14]} size={1.8} seed={4} leaf="#22c55e" />

      {/* ──────────────────────────────────────────────────────── */}
      {/* 3D PIXAR / VINYL CHARACTER: BOY RUNNING PLAYFULLY        */}
      {/* ──────────────────────────────────────────────────────── */}
      <Character
        spec={boySpec}
        position={[boyRunX, 0, 1.2]}
        yaw={0.25}
        scale={1.22}
        anim={{ clip: "run" }}
        gait={boyGait}
        face={FACES.laugh}
        holdR={<HeldPaperAirplane />}
      />

      {/* ──────────────────────────────────────────────────────── */}
      {/* PHYSICAL 3D METERS & INTERACTIVE CLUES                   */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. Physical 3D Pressure Manometer Gauge (Resting at ~10% Carefree) */}
      <PhysicalManometer3D position={[3.2, 1.4, 0.2]} rotation={[0, -0.4, 0]} scale={0.95} />

      {/* 2. Mechanical Life Stage Odometer Counter */}
      <LifeStageOdometer3D position={[-3.2, 1.4, 0.2]} rotation={[0, 0.4, 0]} scale={0.95} />

      {/* 3. Interactive Visual Clue #1 (Pointing to Boy's Playful Run) */}
      <InteractiveClue3D
        clueId={1}
        position={[-1.5, 2.0, 1.4]}
        targetPoint={[boyRunX, 0.35, 1.2]}
        scale={0.88}
      />

      {/* Realistic Boy Photographic Portrait Card */}
      <RealisticPersonCard
        fileName="mens_day/boy_real.jpg"
        position={[-2.4, 1.45, -0.4]}
        rotation={[0, 0.35, 0]}
        scale={0.95}
        caption="AGE 7 • UNSTOPPABLE DREAMS"
        subcaption="Scraped knees & cardboard rockets"
      />
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. SET: MIDNIGHT STUDY ROOM & CRUCIBLE (Stage 2: Age 19 • Frames 780 - 1560)
// ─────────────────────────────────────────────────────────────────────────────
export const YouthCrucibleSet: React.FC<{ frame: number }> = ({ frame }) => {
  const isDeterminedBeat = frame >= 1200;

  const woodTexture = useMemo(() => {
    const t = woodPlanksTex("#451a03");
    t.repeat.set(3, 3);
    t.needsUpdate = true;
    return t;
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* 3D Study Room */}
      <Room
        w={9}
        d={8.5}
        h={4.2}
        wall="#0f172a"
        floor="#1e293b"
        trim="#334155"
        ceiling={true}
        floorBoards={true}
      />

      {/* Window showing dark midnight sky with moon outside */}
      <Window w={3.4} h={2.6} p={[0, 2.3, -4.15]} glow="#1e3a8a" glowIntensity={1.4} curtains="#0f172a" />
      <Clock p={[0, 3.4, -4.1]} />
      <Shelf w={2.4} rows={4} p={[-3.8, 0, -1.8]} r={[0, Math.PI / 2, 0]} wood="#334155" seed={8} />

      {/* Study Desk with Wood Planks Texture */}
      <group position={[0, 0, -0.6]}>
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[2.8, 0.06, 1.4]} />
          <meshStandardMaterial map={woodTexture} roughness={0.6} />
        </mesh>
        {[
          [-1.25, 0.38, -0.55],
          [1.25, 0.38, -0.55],
          [-1.25, 0.38, 0.55],
          [1.25, 0.38, 0.55],
        ].map(([lx, ly, lz], i) => (
          <group key={i} position={[lx, ly, lz]}>
            <mesh position={[0, 0.05, 0]}>
              <cylinderGeometry args={[0.038, 0.038, 0.74, 12]} />
              <meshStandardMaterial color="#1e293b" roughness={0.5} />
            </mesh>
            <mesh position={[0, -0.34, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.08, 12]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        ))}

        {/* Laptop with Glowing Display */}
        <group position={[0, 0.83, 0.05]}>
          <mesh position={[0, 0.01, 0]}>
            <boxGeometry args={[0.58, 0.016, 0.38]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.019, 0.11]}>
            <planeGeometry args={[0.16, 0.1]} />
            <meshStandardMaterial color="#64748b" metalness={0.4} roughness={0.4} />
          </mesh>
          <group position={[0, 0.02, -0.19]} rotation={[-0.24, 0, 0]}>
            <mesh position={[0, 0.2, 0]}>
              <boxGeometry args={[0.58, 0.4, 0.014]} />
              <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.2, 0.01]}>
              <planeGeometry args={[0.54, 0.36]} />
              <meshStandardMaterial
                color="#0284c7"
                emissive="#38bdf8"
                emissiveIntensity={3.2}
                toneMapped={false}
              />
            </mesh>
            <pointLight position={[0, 0.2, 0.2]} color="#38bdf8" intensity={4.5} distance={2.5} decay={2} />
          </group>
        </group>

        {/* Stacks of Thick Textbooks */}
        <group position={[-0.9, 0.83, 0.05]}>
          {[
            { c: "#1d4ed8", h: 0.07, w: 0.36, d: 0.46, ro: 0.05 },
            { c: "#b91c1c", h: 0.065, w: 0.34, d: 0.44, ro: -0.04 },
            { c: "#047857", h: 0.06, w: 0.35, d: 0.43, ro: 0.08 },
            { c: "#b45309", h: 0.055, w: 0.33, d: 0.41, ro: -0.02 },
          ].map((bk, i) => (
            <mesh key={i} position={[0, 0.04 + i * 0.068, 0]} rotation={[0, bk.ro, 0]}>
              <boxGeometry args={[bk.w, bk.h, bk.d]} />
              <meshStandardMaterial color={bk.c} roughness={0.5} />
            </mesh>
          ))}
        </group>

        {/* Realistic Rejection Letters with Red Stamp, Exam Sheets & Thermos */}
        <CrucibleStudyProps position={[0, 0.83, 0]} />

        {/* Green Glass Banker's Desk Lamp */}
        <group position={[1.05, 0.83, -0.2]}>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.1, 0.12, 0.04, 16]} />
            <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[-0.06, 0.24, 0.04]} rotation={[0.22, 0, -0.25]}>
            <cylinderGeometry args={[0.014, 0.014, 0.46, 8]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
          </mesh>
          <group position={[-0.14, 0.46, 0.12]} rotation={[0.4, 0, -0.5]}>
            <mesh position={[0, 0, 0]}>
              <coneGeometry args={[0.14, 0.18, 16, 1, true]} />
              <meshStandardMaterial color="#047857" metalness={0.2} roughness={0.3} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0, -0.02, 0]}>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshStandardMaterial color="#ffffff" emissive="#fef08a" emissiveIntensity={4.5} toneMapped={false} />
            </mesh>
            <pointLight position={[0, -0.08, 0]} color="#fef08a" intensity={9.0} distance={3.5} decay={2} />
          </group>
        </group>
      </group>

      {/* ──────────────────────────────────────────────────────── */}
      {/* 3D PIXAR / VINYL CHARACTER: YOUTH AT STUDY DESK          */}
      {/* ──────────────────────────────────────────────────────── */}
      <Character
        spec={youthSpec}
        position={[0, 0, isDeterminedBeat ? 0.35 : 0.05]}
        yaw={0}
        scale={1.16}
        anim={{ clip: isDeterminedBeat ? "talk" : "think" }}
        face={isDeterminedBeat ? FACES.think : FACES.worried}
      />

      {/* ──────────────────────────────────────────────────────── */}
      {/* PHYSICAL 3D METERS & INTERACTIVE CLUES                   */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. Physical 3D Pressure Manometer Gauge (Cranks to 56% Amber Zone) */}
      <PhysicalManometer3D position={[2.8, 1.5, -0.4]} rotation={[0, -0.45, 0]} scale={0.95} />

      {/* 2. Mechanical Life Stage Odometer Counter */}
      <LifeStageOdometer3D position={[-2.8, 1.5, -0.4]} rotation={[0, 0.45, 0]} scale={0.95} />

      {/* 3. Interactive Visual Clue #2 (Targeting Midnight Study Lamp & Rejection Letter) */}
      <InteractiveClue3D
        clueId={2}
        position={[-1.5, 2.1, 0.5]}
        targetPoint={[0.42, 0.85, -0.4]}
        scale={0.88}
      />

      {/* Realistic Student / Youth Photo Card */}
      <RealisticPersonCard
        fileName="mens_day/youth_real.jpg"
        position={[-2.4, 1.45, -0.2]}
        rotation={[0, 0.38, 0]}
        scale={0.95}
        caption="AGE 19 • THE CRUCIBLE"
        subcaption="Midnight desk & exam papers"
      />
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. SET: CITY STREET & STOREFRONT (Stage 3: Age 30 Provider • Frames 1560 - 2380)
// ─────────────────────────────────────────────────────────────────────────────
export const ProviderCitySet: React.FC<{ frame: number }> = ({ frame }) => {
  const providerWalkZ = 1.8 - ((frame - 1560) * 0.007);
  const providerGait = (frame - 1560) * 0.16;

  const roadTex = useMemo(() => {
    const t = roadAsphaltTex();
    t.repeat.set(1, 8);
    t.needsUpdate = true;
    return t;
  }, []);

  const sidewalkTexture = useMemo(() => {
    const t = sidewalkTex();
    t.repeat.set(1, 8);
    t.needsUpdate = true;
    return t;
  }, []);

  const brickTexture = useMemo(() => {
    const t = brickWallTex();
    t.repeat.set(4, 2);
    t.needsUpdate = true;
    return t;
  }, []);

  const windowGlow = useMemo(() => {
    return windowWarmGlowTex();
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Wet City Asphalt Road */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 60]} />
        <meshStandardMaterial map={roadTex} roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Painted Yellow Center Road Line */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.18, 60]} />
        <meshStandardMaterial color="#facc15" roughness={0.5} />
      </mesh>

      {/* Sidewalk with Curb */}
      <group position={[4.5, 0.1, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[3, 60]} />
          <meshStandardMaterial map={sidewalkTexture} roughness={0.7} />
        </mesh>
        <mesh position={[-1.5, -0.05, 0]}>
          <boxGeometry args={[0.2, 0.2, 60]} />
          <meshStandardMaterial color="#475569" roughness={0.6} />
        </mesh>
      </group>

      {/* Victorian Cast-Iron Streetlamp */}
      <group position={[3.3, 0, 1.5]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.16, 0.24, 0.7, 8]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 2.2, 12]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0, 3.0, 0]}>
          <cylinderGeometry args={[0.18, 0.1, 0.2, 8]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.4} />
        </mesh>
        <mesh position={[0, 3.25, 0]}>
          <cylinderGeometry args={[0.22, 0.16, 0.4, 6]} />
          <meshStandardMaterial
            color="#fef08a"
            emissive="#f59e0b"
            emissiveIntensity={3.5}
            toneMapped={false}
          />
        </mesh>
        <pointLight position={[0, 3.25, 0]} color="#fbbf24" intensity={24} distance={12} decay={1.8} />
      </group>

      {/* Storefront with Brick Facade & Glowing Window */}
      <group position={[7.5, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 2.4, 0]}>
          <boxGeometry args={[8, 4.8, 4]} />
          <meshStandardMaterial map={brickTexture} roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.8, 2.01]}>
          <planeGeometry args={[3.6, 2.2]} />
          <meshStandardMaterial
            map={windowGlow}
            emissive="#f59e0b"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Realistic Window Display: Winter Leather Jacket, Vintage Doll, Rx Medicine Bottles */}
      <ProviderStoreDisplayProps position={[7.5, 0, 0]} />

      {/* ──────────────────────────────────────────────────────── */}
      {/* 3D PIXAR / VINYL CHARACTER: PROVIDER WALKING HOME        */}
      {/* ──────────────────────────────────────────────────────── */}
      <Character
        spec={providerSpec}
        position={[3.8, 0.1, providerWalkZ]}
        yaw={-0.15}
        scale={1.16}
        anim={{ clip: "walk" }}
        gait={providerGait}
        face={FACES.proud}
        holdR={<HeldGiftBox />}
        holdL={<HeldShoppingBag />}
      />

      {/* ──────────────────────────────────────────────────────── */}
      {/* PHYSICAL 3D METERS & INTERACTIVE CLUES                   */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. Physical 3D Pressure Manometer Gauge (Vibrating at 84% in High Orange Zone) */}
      <PhysicalManometer3D position={[1.4, 1.5, 0.8]} rotation={[0, 0.35, 0]} scale={0.95} />

      {/* 2. Mechanical Life Stage Odometer Counter */}
      <LifeStageOdometer3D position={[-2.4, 1.5, 0.8]} rotation={[0, 0.35, 0]} scale={0.95} />

      {/* 3. Interactive Visual Clue #3 (Targeting the Scuffed Leather Shoes) */}
      <InteractiveClue3D
        clueId={3}
        position={[2.0, 2.1, 1.6]}
        targetPoint={[3.8, 0.15, providerWalkZ]}
        scale={0.88}
      />

      {/* Realistic Working Provider Photo Card */}
      <RealisticPersonCard
        fileName="mens_day/provider_real.jpg"
        position={[0.2, 1.45, 0.4]}
        rotation={[0, 0.35, 0]}
        scale={0.95}
        caption="AGE 30 • SILENT PROVIDER"
        subcaption="Scuffed shoes, warm family"
      />
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. SET: THE SHIELD LIVING ROOM & STORM (Stage 4: Age 42 Father • Frames 2380 - 3240)
// ─────────────────────────────────────────────────────────────────────────────
export const FatherShieldSet: React.FC<{ frame: number }> = ({ frame }) => {
  const woodTexture = useMemo(() => {
    const t = woodPlanksTex("#78350f");
    t.repeat.set(4, 4);
    t.needsUpdate = true;
    return t;
  }, []);

  const isLightning = (frame % 140 >= 60 && frame % 140 <= 64) || (frame % 280 >= 180 && frame % 280 <= 186);

  const stormRain = useMemo(
    () =>
      Array.from({ length: 110 }, (_, i) => ({
        x: Math.sin(i * 8.3) * 6.5,
        y: Math.cos(i * 4.7) * 3 + 3,
        z: -3.8 + (i % 3) * 0.2,
        speed: 0.28 + (i % 4) * 0.08,
      })),
    []
  );

  return (
    <group position={[0, 0, 0]}>
      {/* Warm Living Room Interior */}
      <Room
        w={9.5}
        d={8.5}
        h={4.2}
        wall="#78350f"
        floor="#451a03"
        trim="#fed7aa"
        wainscot="#92400e"
        ceiling={true}
        floorBoards={true}
      />

      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[9.4, 8.4]} />
        <meshStandardMaterial map={woodTexture} roughness={0.5} />
      </mesh>

      {/* Large Picture Window facing the dark storm outside */}
      <Window
        w={4.0}
        h={2.8}
        p={[0, 2.3, -4.15]}
        glow={isLightning ? "#bae6fd" : "#0284c7"}
        glowIntensity={isLightning ? 4.8 : 0.8}
        curtains="#92400e"
      />

      {isLightning && (
        <directionalLight position={[0, 4, -6]} color="#bae6fd" intensity={9} />
      )}

      {/* Warm Floor Lamp */}
      <group position={[-3.6, 0, 1.2]}>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.2, 0.24, 0.08, 16]} />
          <meshStandardMaterial color="#d97706" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[0.024, 0.024, 2.4, 12]} />
          <meshStandardMaterial color="#d97706" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 2.2, 0]}>
          <cylinderGeometry args={[0.28, 0.38, 0.44, 16, 1, true]} />
          <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={2.5} side={THREE.DoubleSide} />
        </mesh>
        <pointLight position={[0, 2.2, 0]} color="#f59e0b" intensity={15} distance={8} decay={1.8} />
      </group>

      {/* Realistic Hospital Bill Prop with Overdue Stamp & Side Table */}
      <ShieldLivingRoomProps position={[2.6, 0, 0.4]} />

      {/* Rain streaks outside window */}
      {stormRain.map((d, i) => {
        const fallY = ((d.y - frame * d.speed * 0.28) % 5) + 0.4;
        return (
          <mesh key={i} position={[d.x, fallY, d.z]} geometry={planeG()} scale={[0.025, 0.4, 1]} rotation={[0, 0, -0.15]}>
            <meshBasicMaterial color="#93c5fd" transparent opacity={0.45} side={THREE.DoubleSide} />
          </mesh>
        );
      })}

      {/* ──────────────────────────────────────────────────────── */}
      {/* 3D PIXAR / VINYL CHARACTER: FATHER WITH CHILD ON SHOULDERS */}
      {/* ──────────────────────────────────────────────────────── */}
      <Character
        spec={fatherSpec}
        position={[0.2, 0, 0.2]}
        yaw={0}
        scale={1.22}
        anim={{ clip: "idle" }}
        face={FACES.proud}
      >
        <Character
          spec={toddlerSpec}
          position={[0, 1.55, 0]}
          yaw={0}
          scale={0.88}
          anim={{ clip: "cheer" }}
          face={FACES.laugh}
        />
      </Character>

      {/* ──────────────────────────────────────────────────────── */}
      {/* PHYSICAL 3D METERS & INTERACTIVE CLUES                   */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. Physical 3D Pressure Manometer Gauge (Surging to 98% in Critical Red Zone) */}
      <PhysicalManometer3D position={[2.6, 1.5, -0.2]} rotation={[0, -0.45, 0]} scale={0.95} />

      {/* 2. Mechanical Life Stage Odometer Counter */}
      <LifeStageOdometer3D position={[-2.8, 1.5, -0.2]} rotation={[0, 0.45, 0]} scale={0.95} />

      {/* 3. Interactive Visual Clue #4 (Targeting Storm Shield & Hospital Bills) */}
      <InteractiveClue3D
        clueId={4}
        position={[-1.4, 2.1, 0.6]}
        targetPoint={[2.6, 0.5, 0.4]}
        scale={0.88}
      />

      {/* Realistic Father and Child Photo Card */}
      <RealisticPersonCard
        fileName="mens_day/father_real.jpg"
        position={[-2.4, 1.45, 0.1]}
        rotation={[0, 0.38, 0]}
        scale={0.95}
        caption="AGE 42 • THE SHIELD"
        subcaption="Absorbing the storm for family"
      />
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. SET: AUTUMN GOLDEN PORCH (Stage 5: Age 70 Elder • Frames 3240 - 4075)
// ─────────────────────────────────────────────────────────────────────────────
export const ElderPorchSet: React.FC<{ frame: number }> = ({ frame }) => {
  const woodTexture = useMemo(() => {
    const t = woodPlanksTex("#b45309");
    t.repeat.set(4, 2);
    t.needsUpdate = true;
    return t;
  }, []);

  const leaves = useMemo(
    () =>
      Array.from({ length: 55 }, (_, i) => ({
        x: Math.sin(i * 7.1) * 8,
        y: Math.cos(i * 3.3) * 3 + 3,
        z: Math.sin(i * 5.7) * 5 - 2,
        speed: 0.09 + (i % 3) * 0.03,
        c: ["#d97706", "#dc2626", "#ea580c", "#f59e0b"][i % 4],
      })),
    []
  );

  const rockAngle = Math.sin(frame * 0.06) * 0.08;

  return (
    <group position={[0, 0, 0]}>
      {/* Golden Sunset Sun in Horizon */}
      <Sun color="#f59e0b" size={12} p={[0, 8, -28]} />
      <LightShaft color="#fef08a" opacity={0.22} w={7} len={26} p={[0, 9, -10]} r={[0.55, 0, 0]} />

      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#854d0e" roughness={0.8} />
      </mesh>

      {/* Wooden Porch Deck */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[8.5, 0.3, 5]} />
          <meshStandardMaterial map={woodTexture} roughness={0.6} />
        </mesh>
        <group position={[0, 0.3, 2.4]}>
          <mesh position={[0, 0.9, 0]}>
            <boxGeometry args={[8.5, 0.08, 0.14]} />
            <meshStandardMaterial color="#ffffff" roughness={0.5} />
          </mesh>
          {Array.from({ length: 22 }, (_, i) => (
            <mesh key={i} position={[-4.0 + i * 0.38, 0.45, 0]}>
              <cylinderGeometry args={[0.025, 0.025, 0.8, 8]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.5} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ──────────────────────────────────────────────────────── */}
      {/* 3D PIXAR / VINYL CHARACTER: ELDER IN ROCKING CHAIR       */}
      {/* ──────────────────────────────────────────────────────── */}
      <group position={[0, 0.3, -0.4]} rotation={[rockAngle, 0, 0]}>
        <mesh position={[-0.38, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[1.6, 0.035, 8, 24, Math.PI * 0.4]} />
          <meshStandardMaterial color="#451a03" roughness={0.6} />
        </mesh>
        <mesh position={[0.38, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[1.6, 0.035, 8, 24, Math.PI * 0.4]} />
          <meshStandardMaterial color="#451a03" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.48, 0]}>
          <boxGeometry args={[0.74, 0.06, 0.74]} />
          <meshStandardMaterial color="#78350f" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.95, -0.34]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[0.74, 0.85, 0.06]} />
          <meshStandardMaterial color="#78350f" roughness={0.6} />
        </mesh>

        <Character
          spec={elderSpec}
          position={[0, 0.45, 0.05]}
          yaw={0}
          scale={1.12}
          anim={{ clip: "sit" }}
          face={FACES.love}
          holdR={<HeldCoffeeMug />}
        />
      </group>

      {/* Small Porch Table with Ornate Framed Family Portrait ("family that was loved and safe") */}
      <ElderPorchProps position={[1.8, 0.3, -0.4]} />

      <Tree p={[6.5, 0, -6]} size={1.8} seed={6} leaf="#ea580c" />
      <Tree p={[-7, 0, -8]} size={1.6} seed={7} leaf="#d97706" />

      {/* Falling Autumn Leaves */}
      {leaves.map((l, i) => {
        const fallY = ((l.y - frame * l.speed * 0.15) % 5) + 0.3;
        const rotZ = frame * 0.04 + i;
        return (
          <mesh key={i} position={[l.x, fallY, l.z]} rotation={[0.4, 0, rotZ]} geometry={planeG()} scale={[0.18, 0.18, 1]}>
            <meshStandardMaterial color={l.c} roughness={0.6} side={THREE.DoubleSide} />
          </mesh>
        );
      })}

      {/* ──────────────────────────────────────────────────────── */}
      {/* PHYSICAL 3D METERS & INTERACTIVE CLUES                   */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. Physical 3D Pressure Manometer Gauge (Venting steam puff, settling into 100% Peace) */}
      <PhysicalManometer3D position={[3.2, 1.4, -0.2]} rotation={[0, -0.4, 0]} scale={0.95} />

      {/* 2. Mechanical Life Stage Odometer Counter */}
      <LifeStageOdometer3D position={[-3.2, 1.4, -0.2]} rotation={[0, 0.4, 0]} scale={0.95} />

      {/* 3. Interactive Visual Clue #5 (Targeting Framed Family Portrait) */}
      <InteractiveClue3D
        clueId={5}
        position={[-1.4, 2.0, 0.6]}
        targetPoint={[1.8, 0.58, -0.4]}
        scale={0.88}
      />

      {/* Realistic Elder Grandfather Photo Card */}
      <RealisticPersonCard
        fileName="mens_day/elder_real.jpg"
        position={[-2.4, 1.4, -0.2]}
        rotation={[0, 0.35, 0]}
        scale={0.95}
        caption="AGE 70 • LIVING MONUMENT"
        subcaption="Generations of loved family"
      />
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. SET: THE GLOBAL TRIBUTE AMPHITHEATER (Stage 6: Climax • Frames 4075 - 5000)
// ─────────────────────────────────────────────────────────────────────────────
export const GrandTributeSet: React.FC<{ frame: number }> = () => {
  const marbleTexture = useMemo(() => {
    return sidewalkTex();
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Golden Sunrise in the horizon */}
      <Sun color="#fbbf24" size={11} p={[0, 10, -32]} />
      <LightShaft color="#fef08a" opacity={0.25} w={9} len={30} p={[0, 12, -14]} r={[0.55, 0, 0]} />

      {/* Classical Tiered Amphitheater Marble Floor */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[24, 32]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Classical Neoclassical Columns in background */}
      {[-8, -5, -2, 2, 5, 8].map((cx, i) => (
        <group key={i} position={[cx, 0, -6]}>
          <mesh position={[0, 0.15, 0]}>
            <boxGeometry args={[0.7, 0.3, 0.7]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.4} />
          </mesh>
          <mesh position={[0, 2.2, 0]}>
            <cylinderGeometry args={[0.26, 0.28, 3.8, 16]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.4} />
          </mesh>
          <mesh position={[0, 4.2, 0]}>
            <boxGeometry args={[0.75, 0.25, 0.75]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Falling 3D Confetti celebrating Men's Day */}
      <Confetti
        count={260}
        area={[18, 10, 14]}
        center={[0, 5.0, 0]}
        from={4000}
        speed={0.9}
        colors={["#f59e0b", "#38bdf8", "#22c55e", "#fbbf24", "#ffffff", "#ec4899"]}
      />

      {/* Neoclassical Golden Monument Plaque & Torches for International Men's Day */}
      <GrandMensDayMonument position={[0, 0, -2.8]} />

      {/* ──────────────────────────────────────────────────────── */}
      {/* ALL 5 GENERATIONS OF 3D PIXAR / VINYL CHARACTERS STANDING TOGETHER */}
      {/* ──────────────────────────────────────────────────────── */}
      <group position={[0, 0, 0]}>
        {/* 1. Boy (Age 7) */}
        <Character
          spec={boySpec}
          position={[-2.4, 0, 0]}
          yaw={0.2}
          scale={1.18}
          anim={{ clip: "cheer" }}
          face={FACES.laugh}
          holdR={<HeldPaperAirplane />}
        />

        {/* 2. Youth (Age 19) */}
        <Character
          spec={youthSpec}
          position={[-1.2, 0, 0.05]}
          yaw={0.1}
          scale={1.12}
          anim={{ clip: "talk" }}
          face={FACES.proud}
        />

        {/* 3. Provider (Age 30) */}
        <Character
          spec={providerSpec}
          position={[0, 0, 0.12]}
          yaw={0}
          scale={1.16}
          anim={{ clip: "talk" }}
          face={FACES.proud}
          holdR={<HeldGiftBox />}
        />

        {/* 4. Father (Age 42) */}
        <Character
          spec={fatherSpec}
          position={[1.2, 0, 0.05]}
          yaw={-0.1}
          scale={1.18}
          anim={{ clip: "idle" }}
          face={FACES.proud}
        >
          <Character
            spec={toddlerSpec}
            position={[0, 1.55, 0]}
            yaw={0}
            scale={0.88}
            anim={{ clip: "cheer" }}
            face={FACES.laugh}
          />
        </Character>

        {/* 5. Elder (Age 70) */}
        <Character
          spec={elderSpec}
          position={[2.4, 0, -0.05]}
          yaw={-0.2}
          scale={1.1}
          anim={{ clip: "talk" }}
          face={FACES.love}
        />
      </group>

      {/* ──────────────────────────────────────────────────────── */}
      {/* PHYSICAL 3D METERS & INTERACTIVE CLUES                   */}
      {/* ──────────────────────────────────────────────────────── */}
      {/* 1. Physical 3D Pressure Manometer Gauge (100% Radiant Gold) */}
      <PhysicalManometer3D position={[3.6, 1.5, 0.2]} rotation={[0, -0.4, 0]} scale={0.95} />

      {/* 2. Mechanical Life Stage Odometer Counter */}
      <LifeStageOdometer3D position={[-3.6, 1.5, 0.2]} rotation={[0, 0.4, 0]} scale={0.95} />

      {/* 3. Interactive Visual Clue #6 (Targeting the Central Plaque) */}
      <InteractiveClue3D
        clueId={6}
        position={[0, 2.8, 0.6]}
        targetPoint={[0, 0.72, -2.0]}
        scale={0.92}
      />

      {/* Grand Central Tribute Photo Card */}
      <RealisticPersonCard
        fileName="mens_day/tribute_real.jpg"
        position={[0, 2.7, -1.8]}
        scale={1.6}
        caption="HAPPY INTERNATIONAL MEN'S DAY"
        subcaption="We see your sweat. We honor your heart."
      />
    </group>
  );
};
