import React, { useMemo } from "react";
import * as THREE from "three";
import { staticFile } from "remotion";

// Helper texture loader for downloaded realistic props
const usePropTexture = (fileName: string) => {
  return useMemo(() => {
    try {
      const loader = new THREE.TextureLoader();
      const tex = loader.load(staticFile(`props/${fileName}`));
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    } catch {
      return null;
    }
  }, [fileName]);
};

// ─────────────────────────────────────────────────────────────────────────────
// 1. CARDBOARD BOX SPACESHIP (Act 1: Playful Boyhood)
// "when a cardboard box was an intergalactic spaceship..."
// ─────────────────────────────────────────────────────────────────────────────
export const CardboardSpaceshipProp: React.FC<{ position?: [number, number, number]; rotation?: [number, number, number] }> = ({
  position = [1.8, 0, -1.2],
  rotation = [0, -0.4, 0],
}) => {
  const cardboardTex = usePropTexture("cardboard.jpg");

  return (
    <group position={position} rotation={rotation} scale={1.1}>
      {/* Main Cardboard Hull Box */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.1, 0.9, 1.3]} />
        <meshStandardMaterial
          map={cardboardTex || undefined}
          color={cardboardTex ? "#ffffff" : "#c49a6c"}
          roughness={0.9}
        />
      </mesh>

      {/* Top Open Flaps */}
      <mesh position={[-0.56, 0.95, 0]} rotation={[0, 0, 0.4]}>
        <boxGeometry args={[0.35, 0.02, 1.25]} />
        <meshStandardMaterial
          map={cardboardTex || undefined}
          color={cardboardTex ? "#ffffff" : "#b48b5d"}
          roughness={0.9}
        />
      </mesh>
      <mesh position={[0.56, 0.95, 0]} rotation={[0, 0, -0.4]}>
        <boxGeometry args={[0.35, 0.02, 1.25]} />
        <meshStandardMaterial
          map={cardboardTex || undefined}
          color={cardboardTex ? "#ffffff" : "#b48b5d"}
          roughness={0.9}
        />
      </mesh>

      {/* Silver Duct Tape Strips across corners */}
      {[-0.54, 0.54].map((x, i) => (
        <mesh key={i} position={[x, 0.45, 0]}>
          <boxGeometry args={[0.06, 0.88, 0.06]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}

      {/* Left & Right Cardboard Rocket Booster Wings */}
      <group position={[-0.65, 0.35, 0]} rotation={[0, 0, 0.2]}>
        {/* Rocket Fin */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.4, 0.04, 0.7]} />
          <meshStandardMaterial color="#dc2626" roughness={0.7} />
        </mesh>
        {/* Cardboard Thruster Tube */}
        <mesh position={[-0.1, 0, -0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.6, 16]} />
          <meshStandardMaterial color="#78350f" roughness={0.8} />
        </mesh>
      </group>

      <group position={[0.65, 0.35, 0]} rotation={[0, 0, -0.2]}>
        {/* Rocket Fin */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.4, 0.04, 0.7]} />
          <meshStandardMaterial color="#dc2626" roughness={0.7} />
        </mesh>
        {/* Cardboard Thruster Tube */}
        <mesh position={[0.1, 0, -0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.6, 16]} />
          <meshStandardMaterial color="#78350f" roughness={0.8} />
        </mesh>
      </group>

      {/* Front Cockpit Instrument Panel (Hand-Drawn Controls) */}
      <group position={[0, 0.55, 0.66]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.7, 0.4]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
        {/* Radar dial */}
        <mesh position={[-0.2, 0.06, 0.01]}>
          <circleGeometry args={[0.1, 16]} />
          <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={1.5} toneMapped={false} />
        </mesh>
        {/* Big Red "LAUNCH" Button */}
        <mesh position={[0.18, 0.06, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.04, 16]} />
          <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={1.2} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. REJECTION LETTERS & EXAM PAPERS (Act 2: The Crucible)
// "midnight study lamps, competitive exams, stacks of rejection letters..."
// ─────────────────────────────────────────────────────────────────────────────
export const CrucibleStudyProps: React.FC<{ position?: [number, number, number] }> = ({
  position = [0, 0.83, 0],
}) => {
  const rejectionTex = usePropTexture("rejection_letter.jpg");

  return (
    <group position={position}>
      {/* Primary Rejection Letter front and center on the desk */}
      <group position={[0.42, 0.02, 0.18]} rotation={[-Math.PI / 2, 0, 0.14]}>
        <mesh receiveShadow>
          <planeGeometry args={[0.38, 0.52]} />
          <meshStandardMaterial
            map={rejectionTex || undefined}
            color={rejectionTex ? "#ffffff" : "#f8fafc"}
            roughness={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Bold Red "REJECTED" Rubber Stamp Bar */}
        <mesh position={[0.02, 0.08, 0.005]} rotation={[0, 0, -0.22]}>
          <planeGeometry args={[0.26, 0.08]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#b91c1c"
            emissiveIntensity={1.2}
            roughness={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Stacks of white and amber competitive exam answer sheets */}
      {[-0.04, 0.06, -0.02].map((rot, i) => (
        <mesh key={i} position={[-0.48, 0.01 + i * 0.008, 0.18]} rotation={[-Math.PI / 2, 0, rot]}>
          <planeGeometry args={[0.36, 0.48]} />
          <meshStandardMaterial color={i === 0 ? "#fef08a" : "#f1f5f9"} roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      ))}

      {/* Red Correction Pen */}
      <group position={[-0.24, 0.035, 0.25]} rotation={[0, 0.6, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.28, 8]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[0.15, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.008, 0.04, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Steaming Midnight Coffee Thermos */}
      <group position={[0.9, 0.02, 0.22]}>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.36, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.065, 0.075, 0.08, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. STOREFRONT WINDOW DISPLAY & SCUFFED SHOES (Act 3: The Silent Provider)
// "He buys his partner the jacket she wanted... gets his parents medicine on time...
// buys his daughter the doll... and wears the same pair of scuffed leather shoes"
// ─────────────────────────────────────────────────────────────────────────────
export const ProviderStoreDisplayProps: React.FC<{ position?: [number, number, number] }> = ({
  position = [7.5, 0, 0],
}) => {
  const jacketTex = usePropTexture("leather_jacket.jpg");
  const dollTex = usePropTexture("vintage_doll.jpg");
  const medicineTex = usePropTexture("medicine_bottle.jpg");

  return (
    <group position={position} rotation={[0, -Math.PI / 2, 0]}>
      {/* 1. Mannequin wearing the Stylish Winter Leather Jacket */}
      <group position={[-1.2, 0.8, 1.7]}>
        {/* Display Pedestal */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 0.3, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} />
        </mesh>
        {/* Stand Pole */}
        <mesh position={[0, 0.65, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Mannequin Torso with Realistic Leather Jacket Texture */}
        <mesh position={[0, 1.25, 0]}>
          <boxGeometry args={[0.62, 0.8, 0.35]} />
          <meshStandardMaterial
            map={jacketTex || undefined}
            color={jacketTex ? "#ffffff" : "#3b2615"}
            roughness={0.4}
            metalness={0.15}
          />
        </mesh>
        {/* Warm Golden Display Spotlight */}
        <pointLight position={[0, 1.8, 0.4]} color="#fef08a" intensity={8} distance={3} decay={2} />
      </group>

      {/* 2. Glass Display Case with Vintage Plush Doll */}
      <group position={[1.2, 0.8, 1.7]}>
        {/* Pedestal */}
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[0.7, 0.6, 0.7]} />
          <meshStandardMaterial color="#334155" roughness={0.4} />
        </mesh>
        {/* Doll Image Plate inside glass case */}
        <mesh position={[0, 0.85, 0]} rotation={[0, -0.2, 0]}>
          <planeGeometry args={[0.48, 0.58]} />
          <meshStandardMaterial
            map={dollTex || undefined}
            color={dollTex ? "#ffffff" : "#f472b6"}
            roughness={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Glass Cube Enclosure */}
        <mesh position={[0, 0.85, 0]}>
          <boxGeometry args={[0.6, 0.65, 0.6]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.85}
            opacity={0.3}
            transparent
            roughness={0.1}
            ior={1.5}
          />
        </mesh>
      </group>

      {/* 3. Pharmacy Counter with Prescription Medicine Bottles */}
      <group position={[0, 0.8, 1.8]}>
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[0.9, 0.4, 0.45]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
        {/* Amber Medicine Bottle with Rx Label */}
        <group position={[-0.15, 0.55, 0]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.28, 16]} />
            <meshStandardMaterial
              map={medicineTex || undefined}
              color={medicineTex ? "#ffffff" : "#d97706"}
              roughness={0.3}
            />
          </mesh>
          {/* White Safety Cap */}
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 0.06, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
        </group>
        {/* Second Smaller Amber Dropper Bottle */}
        <group position={[0.18, 0.52, -0.05]}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.22, 16]} />
            <meshStandardMaterial color="#b45309" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.13, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.05, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 4. HOSPITAL BILL & FAMILY PROPS (Act 4: The Shield)
// "staring at hospital bills late at night..."
// ─────────────────────────────────────────────────────────────────────────────
export const ShieldLivingRoomProps: React.FC<{ position?: [number, number, number] }> = ({
  position = [2.2, 0, 0],
}) => {
  const billTex = usePropTexture("hospital_bill.jpg");

  return (
    <group position={position}>
      {/* Side Wooden Table */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.06, 24]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.44, 12]} />
        <meshStandardMaterial color="#451a03" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.35, 0.38, 0.04, 16]} />
        <meshStandardMaterial color="#451a03" roughness={0.7} />
      </mesh>

      {/* Hospital Bill Sheet with Overdue Red Stamp */}
      <group position={[0, 0.49, 0.05]} rotation={[-Math.PI / 2, 0, 0.2]}>
        <mesh receiveShadow>
          <planeGeometry args={[0.38, 0.5]} />
          <meshStandardMaterial
            map={billTex || undefined}
            color={billTex ? "#ffffff" : "#f8fafc"}
            roughness={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Bold Red "OVERDUE / TOTAL DUE" Stamp */}
        <mesh position={[0.02, 0.06, 0.005]} rotation={[0, 0, -0.18]}>
          <planeGeometry args={[0.26, 0.07]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#991b1b"
            emissiveIntensity={1.4}
            roughness={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* Small Medicine Bottle beside bill */}
      <group position={[-0.26, 0.57, -0.15]}>
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 0.16, 12]} />
          <meshStandardMaterial color="#d97706" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.03, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. FRAMED FAMILY PORTRAIT ON PORCH TABLE (Act 5: The Porch of Peace)
// "his monument is living right in front of him: a family that was loved, protected, and safe"
// ─────────────────────────────────────────────────────────────────────────────
export const ElderPorchProps: React.FC<{ position?: [number, number, number] }> = ({
  position = [1.8, 0.3, -0.4],
}) => {
  const portraitTex = usePropTexture("family_portrait.jpg");

  return (
    <group position={position}>
      {/* Small Porch Round Table */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.05, 20]} />
        <meshStandardMaterial color="#78350f" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.34, 12]} />
        <meshStandardMaterial color="#451a03" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.3, 0.32, 0.04, 16]} />
        <meshStandardMaterial color="#451a03" roughness={0.7} />
      </mesh>

      {/* Ornate Gold Frame with Family Portrait */}
      <group position={[0, 0.58, 0]} rotation={[-0.15, -0.3, 0]}>
        {/* Golden Picture Frame */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.44, 0.36, 0.03]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Family Portrait Image Face */}
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[0.38, 0.3]} />
          <meshStandardMaterial
            map={portraitTex || undefined}
            color={portraitTex ? "#ffffff" : "#fef3c7"}
            roughness={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Frame Stand Kick leg */}
        <mesh position={[0, -0.08, -0.1]} rotation={[0.4, 0, 0]}>
          <boxGeometry args={[0.06, 0.22, 0.015]} />
          <meshStandardMaterial color="#78350f" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 6. GRAND MONUMENT PEDESTAL FOR INTERNATIONAL MEN'S DAY (Act 6: Climax)
// "Happy International Men's Day to the men who held the line"
// ─────────────────────────────────────────────────────────────────────────────
export const GrandMensDayMonument: React.FC<{ position?: [number, number, number] }> = ({
  position = [0, 0, -3.2],
}) => {
  return (
    <group position={position}>
      {/* Classical Stepped Marble Pedestal */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[5.2, 0.36, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.44, 0]}>
        <boxGeometry args={[4.6, 0.22, 1.5]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Golden Engraved Tribute Plaque */}
      <group position={[0, 0.72, 0.76]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.8, 0.44, 0.04]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.25} />
        </mesh>
        {/* Glowing Embossed Rim */}
        <mesh position={[0, 0, 0.022]}>
          <planeGeometry args={[3.7, 0.38]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#d97706"
            emissiveIntensity={1.8}
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
        <pointLight position={[0, 0, 0.4]} color="#fef08a" intensity={8} distance={4} decay={1.8} />
      </group>

      {/* Flanking Neoclassical Golden Torches / Braziers */}
      {[-2.2, 2.2].map((bx, i) => (
        <group key={i} position={[bx, 0.55, 0]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.16, 0.12, 1.0, 16]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.08, 0]}>
            <cylinderGeometry args={[0.28, 0.12, 0.24, 16, 1, true]} />
            <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Flame Glow Sphere */}
          <mesh position={[0, 1.22, 0]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive="#f97316"
              emissiveIntensity={4.5}
              toneMapped={false}
            />
          </mesh>
          <pointLight position={[0, 1.25, 0]} color="#f97316" intensity={12} distance={5} decay={2} />
        </group>
      ))}
    </group>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// 7. REALISTIC PERSON ARCHIVAL PHOTO CARD (Viral Documentary Evidence)
// Displays authentic photographic portraits of the person at each life stage.
// ─────────────────────────────────────────────────────────────────────────────
export const RealisticPersonCard: React.FC<{
  fileName: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  caption?: string;
  subcaption?: string;
}> = ({
  fileName,
  position = [0, 1.4, 0],
  rotation = [0, 0, 0],
  scale = 1.0,
  caption,
  subcaption,
}) => {
  const photoTex = useMemo(() => {
    try {
      const loader = new THREE.TextureLoader();
      const tex = loader.load(staticFile(fileName));
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    } catch {
      return null;
    }
  }, [fileName]);

  const labelTex = useMemo(() => {
    if (!caption) return null;
    const cv = document.createElement("canvas");
    cv.width = 512;
    cv.height = 128;
    const ctx = cv.getContext("2d");
    if (!ctx) return null;

    ctx.fillStyle = "#fffaf0";
    ctx.fillRect(0, 0, 512, 128);

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 116);

    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(36, 64, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(caption, 60, 56);

    if (subcaption) {
      ctx.fillStyle = "#64748b";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText(subcaption, 60, 92);
    }

    const tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [caption, subcaption]);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Archival White Polaroid Card Plinth */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.5, 1.85, 0.04]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.7} />
      </mesh>

      {/* Real Photo Surface */}
      <mesh position={[0, 0.12, 0.022]}>
        <planeGeometry args={[1.36, 1.36]} />
        {photoTex ? (
          <meshBasicMaterial map={photoTex} />
        ) : (
          <meshStandardMaterial color="#334155" roughness={0.8} />
        )}
      </mesh>

      {/* Gold Photo Corner Clips */}
      {[
        [-0.68, 0.8],
        [0.68, 0.8],
        [-0.68, -0.56],
        [0.68, -0.56],
      ].map(([cx, cy], i) => (
        <mesh key={i} position={[cx, cy, 0.025]}>
          <boxGeometry args={[0.08, 0.08, 0.015]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}

      {/* Archival Caption Label Banner */}
      {labelTex && (
        <mesh position={[0, -0.68, 0.024]}>
          <planeGeometry args={[1.36, 0.34]} />
          <meshBasicMaterial map={labelTex} transparent />
        </mesh>
      )}

      {/* Ground Soft Contact Shadow */}
      <mesh position={[0, -0.92, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.6, 0.35]} />
        <meshBasicMaterial color="#020617" transparent opacity={0.3} depthWrite={false} />
      </mesh>
    </group>
  );
};
