// Hand-painted textures drawn on 2D Canvases and cached as THREE.CanvasTexture
// Creates rich, realistic, stylized textures inspired by The Stick Tales & Rick's Clips.
import * as THREE from "three";

export const rng = (seed: number) => {
  let s = (seed * 9301 + 49297) % 233280 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

const cache = new Map<string, THREE.CanvasTexture>();

export const ctex = (
  key: string,
  w: number,
  h: number,
  draw: (g: CanvasRenderingContext2D, r: () => number) => void
): THREE.CanvasTexture => {
  let t = cache.get(key);
  if (!t) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d");
    if (ctx) {
      draw(ctx, rng(key.length * 131 + key.charCodeAt(0)));
      t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      cache.set(key, t);
    } else {
      // Fallback
      t = new THREE.CanvasTexture(cv);
    }
  }
  return t;
};

const pick = <T>(r: () => number, arr: T[]): T => arr[Math.floor(r() * arr.length) % arr.length];

/** Lush stylized meadow grass with hand-painted blades & wildflowers */
export const grassTex = () =>
  ctex("grass", 512, 512, (g, r) => {
    g.fillStyle = "#65a30d"; // vibrant mossy green
    g.fillRect(0, 0, 512, 512);

    // Soft painted patches
    for (let i = 0; i < 60; i++) {
      g.fillStyle = pick(r, ["rgba(74, 138, 12, 0.4)", "rgba(132, 204, 22, 0.35)", "rgba(101, 163, 13, 0.3)"]);
      g.beginPath();
      g.ellipse(r() * 512, r() * 512, 35 + r() * 50, 20 + r() * 30, r() * Math.PI, 0, Math.PI * 2);
      g.fill();
    }

    // Grass blade strokes
    g.lineCap = "round";
    for (let i = 0; i < 2200; i++) {
      const x = r() * 512;
      const y = r() * 512;
      const len = 6 + r() * 10;
      g.strokeStyle = pick(r, ["#4d7c0f", "#84cc16", "#a3e635", "#3f6212"]);
      g.lineWidth = 1.5 + r();
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (r() - 0.5) * 6, y - len);
      g.stroke();
    }

    // Tiny daisies / dandelion flowers
    for (let i = 0; i < 40; i++) {
      const fx = r() * 512;
      const fy = r() * 512;
      g.fillStyle = pick(r, ["#fef08a", "#ffffff", "#fef9c3"]);
      g.beginPath();
      g.arc(fx, fy, 2.5 + r() * 1.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#eab308";
      g.beginPath();
      g.arc(fx, fy, 1.2, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Weathered wooden planks (flooring, porch deck, tables) */
export const woodPlanksTex = (colBase = "#854d0e") =>
  ctex(`wood_${colBase}`, 512, 512, (g, r) => {
    const tones = ["#78350f", "#92400e", "#b45309", "#854d0e", "#a16207"];
    for (let i = 0; i < 16; i++) {
      const y = i * 32;
      g.fillStyle = pick(r, tones);
      g.fillRect(0, y, 512, 32);

      // Plank grain lines
      g.strokeStyle = "rgba(40, 20, 5, 0.28)";
      g.lineWidth = 1.2;
      for (let k = 0; k < 3; k++) {
        const gy = y + 6 + r() * 18;
        g.beginPath();
        g.moveTo(0, gy);
        g.bezierCurveTo(150, gy + 3, 320, gy - 3, 512, gy + (r() - 0.5) * 4);
        g.stroke();
      }

      // Plank edge shadow seam
      g.fillStyle = "rgba(20, 10, 5, 0.65)";
      g.fillRect(0, y, 512, 2.5);

      // Vertical board butt cuts & nails
      const cut = r() * 512;
      g.fillRect(cut, y, 2.5, 32);
      g.fillStyle = "#27170a";
      for (const nx of [16, 496]) {
        g.beginPath();
        g.arc(nx, y + 16, 2, 0, Math.PI * 2);
        g.fill();
      }
    }
  });

/** Hand-laid weathered red brick wall courses */
export const brickWallTex = () =>
  ctex("brick_wall", 512, 512, (g, r) => {
    g.fillStyle = "#cbd5e1"; // mortar base
    g.fillRect(0, 0, 512, 512);

    const brickHues = ["#b91c1c", "#991b1b", "#c2410c", "#9a3412", "#7f1d1d", "#dc2626"];
    for (let row = 0; row < 16; row++) {
      const y = row * 32 + 2;
      for (let i = -1; i < 9; i++) {
        const x = i * 64 + (row % 2) * 32 + 2;
        g.fillStyle = pick(r, brickHues);
        g.fillRect(x, y, 60, 28);

        // Brick top highlight
        g.fillStyle = "rgba(255, 255, 255, 0.15)";
        g.fillRect(x + 1, y, 58, 3);
        // Brick bottom shade
        g.fillStyle = "rgba(0, 0, 0, 0.18)";
        g.fillRect(x + 1, y + 25, 58, 3);
      }
    }
  });

/** Wet city asphalt road with road center lines */
export const roadAsphaltTex = () =>
  ctex("road_asphalt", 512, 512, (g, r) => {
    g.fillStyle = "#1e293b"; // dark wet asphalt
    g.fillRect(0, 0, 512, 512);

    // Fine asphalt texture grains
    for (let i = 0; i < 800; i++) {
      g.fillStyle = pick(r, ["rgba(255,255,255,0.06)", "rgba(0,0,0,0.2)"]);
      g.fillRect(r() * 512, r() * 512, 1.5 + r() * 2, 1.5 + r() * 2);
    }

    // Wet puddle sheen streaks
    for (let i = 0; i < 15; i++) {
      const px = r() * 512;
      const py = r() * 512;
      const grad = g.createRadialGradient(px, py, 0, px, py, 40 + r() * 50);
      grad.addColorStop(0, "rgba(148, 163, 184, 0.22)");
      grad.addColorStop(1, "rgba(30, 41, 59, 0)");
      g.fillStyle = grad;
      g.beginPath();
      g.ellipse(px, py, 60, 20, 0, 0, Math.PI * 2);
      g.fill();
    }
  });

/** Concrete sidewalk with expansion joints */
export const sidewalkTex = () =>
  ctex("sidewalk", 512, 512, (g, r) => {
    g.fillStyle = "#94a3b8";
    g.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 600; i++) {
      g.fillStyle = pick(r, ["rgba(255,255,255,0.08)", "rgba(0,0,0,0.08)"]);
      g.fillRect(r() * 512, r() * 512, 2, 2);
    }

    // Concrete slabs scoring lines
    g.strokeStyle = "rgba(30, 41, 59, 0.5)";
    g.lineWidth = 3;
    g.strokeRect(0, 0, 256, 256);
    g.strokeRect(256, 0, 256, 256);
    g.strokeRect(0, 256, 256, 256);
    g.strokeRect(256, 256, 256, 256);
  });

/** Warm glowing multi-pane window texture (shop, house) */
export const windowWarmGlowTex = () =>
  ctex("window_warm_glow", 256, 256, (g) => {
    const grad = g.createRadialGradient(128, 128, 10, 128, 128, 140);
    grad.addColorStop(0, "#fef08a"); // warm bright center
    grad.addColorStop(0.5, "#f59e0b"); // amber
    grad.addColorStop(1, "#b45309"); // deep golden orange
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);

    // Window muntin grid bars
    g.fillStyle = "#334155";
    g.fillRect(124, 0, 8, 256);
    g.fillRect(0, 124, 256, 8);
    g.strokeRect(4, 4, 248, 248);
  });
