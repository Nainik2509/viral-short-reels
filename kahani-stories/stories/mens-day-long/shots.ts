import type { Shot, Kick } from "../../src/three/camera";
import type { LightKey } from "../../src/three/look";
import { ACT_BOUNDARIES } from "./acts";

export const TOTAL_FRAMES = 5000; // 166.6s @ 30fps (Widescreen 16:9 1920x1080)

export const LIGHT_KEYS: LightKey[] = [
  { at: 0, rig: "morning" },
  { at: ACT_BOUNDARIES.act2_start, rig: "coolIndoor", blend: 24 },
  { at: ACT_BOUNDARIES.act3_start, rig: "night", blend: 28 },
  { at: ACT_BOUNDARIES.act4_start, rig: "tense", blend: 28 },
  { at: ACT_BOUNDARIES.act5_start, rig: "golden", blend: 35 },
  { at: ACT_BOUNDARIES.act6_start, rig: "golden", blend: 35 },
];

export const SHOTS: Shot[] = [
  // Shot 1: Childhood Meadow — Chasing Paper Airplanes (0 - 400)
  {
    id: "childhood_meadow_wide",
    from: 0,
    pos: [3.2, 1.6, 6.5],
    look: [0, 0.9, 1.2],
    pos2: [1.8, 1.35, 4.8],
    look2: [0, 0.9, 1.2],
    fov: 42,
    fov2: 38,
    blur: 0.25,
    ease: "smooth",
  },
  // Shot 2: Low-Angle Boy Launching Airplane (400 - 780)
  {
    id: "boy_airplane_launch",
    from: 400,
    pos: [-1.4, 0.75, 3.2],
    look: [0, 0.85, 1.2],
    pos2: [-0.9, 0.85, 2.5],
    look2: [0, 0.95, 1.2],
    fov: 38,
    fov2: 34,
    blur: 0.45,
    ease: "smooth",
  },
  // Shot 3: Youth Midnight Study Desk & Orbit (780 - 1200 - Exactly on "Then comes 19...")
  {
    id: "youth_study_orbit",
    from: ACT_BOUNDARIES.act2_start, // 780
    pos: [-2.4, 2.2, 2.4],
    look: [0, 0.85, 0],
    pos2: [-1.3, 1.6, 1.9],
    look2: [0, 0.85, 0.1],
    fov: 44,
    fov2: 38,
    blur: 0.3,
    ease: "smooth",
  },
  // Shot 4: Youth Tight Medium — "Become the Safety Net" (1200 - 1560)
  {
    id: "youth_safety_net",
    from: 1200,
    pos: [0.55, 1.25, 1.15],
    look: [0, 0.95, 0.15],
    pos2: [0.35, 1.15, 0.95],
    look2: [0, 0.95, 0.15],
    fov: 34,
    fov2: 30,
    blur: 0.5,
    ease: "smooth",
  },
  // Shot 5: Provider City Street & Storefront (1560 - 2000 - Exactly on "By 30...")
  {
    id: "provider_city_street",
    from: ACT_BOUNDARIES.act3_start, // 1560
    pos: [6.8, 2.2, 5.2],
    look: [3.8, 1.1, 0.6],
    pos2: [4.8, 1.6, 3.2],
    look2: [3.8, 1.1, 0.6],
    fov: 42,
    fov2: 36,
    blur: 0.35,
    ease: "smooth",
  },
  // Shot 6: Low-Angle Worn Shoes to Proud Smile (2000 - 2380)
  {
    id: "provider_shoes_tilt",
    from: 2000,
    pos: [3.4, 0.55, 2.2],
    look: [3.8, 0.4, 0.6],
    pos2: [3.6, 1.25, 2.0],
    look2: [3.8, 1.2, 0.6],
    fov: 35,
    fov2: 32,
    blur: 0.45,
    ease: "smooth",
  },
  // Shot 7: The Shield Living Room — Child on Shoulders (2380 - 2850 - Exactly on "By 40...")
  {
    id: "father_shield_room",
    from: ACT_BOUNDARIES.act4_start, // 2380
    pos: [0.2, 1.5, 4.2],
    look: [0.2, 1.2, 0.2],
    pos2: [0.2, 1.35, 3.0],
    look2: [0.2, 1.2, 0.2],
    fov: 40,
    fov2: 35,
    blur: 0.35,
    ease: "smooth",
  },
  // Shot 8: Window Storm Lightning & Father's Immovable Stand (2850 - 3240)
  {
    id: "father_storm_lightning",
    from: 2850,
    pos: [1.6, 1.3, 2.2],
    look: [0.2, 1.15, 0.2],
    pos2: [1.1, 1.2, 1.7],
    look2: [0.2, 1.15, 0.2],
    fov: 34,
    fov2: 30,
    blur: 0.5,
    ease: "smooth",
  },
  // Shot 9: Autumn Golden Porch — Rocking Chair & Leaves (3240 - 3700 - Exactly on "And then...")
  {
    id: "elder_porch_sunset",
    from: ACT_BOUNDARIES.act5_start, // 3240
    pos: [2.6, 1.5, 3.8],
    look: [0, 1.0, -0.2],
    pos2: [1.6, 1.25, 2.8],
    look2: [0, 1.0, -0.2],
    fov: 42,
    fov2: 36,
    blur: 0.35,
    ease: "smooth",
  },
  // Shot 10: Elder Looking at Living Monument (3700 - 4075)
  {
    id: "elder_monument_gaze",
    from: 3700,
    pos: [0, 1.2, 2.1],
    look: [0, 1.05, -0.2],
    pos2: [0, 1.15, 1.6],
    look2: [0, 1.05, -0.2],
    fov: 32,
    fov2: 28,
    blur: 0.55,
    ease: "smooth",
  },
  // Shot 11: All 5 Generations Side by Side in Golden Dawn (4075 - 4550 - Exactly on "To the boys...")
  {
    id: "all_generations_dawn",
    from: ACT_BOUNDARIES.act6_start, // 4075
    pos: [0, 1.6, 6.5],
    look: [0, 1.15, 0],
    pos2: [0, 2.0, 8.2],
    look2: [0, 1.2, 0],
    fov: 42,
    fov2: 48,
    blur: 0.25,
    ease: "smooth",
  },
  // Shot 12: Grand Illuminated Men's Day Plaque (4550 - 5000)
  {
    id: "grand_mens_day_climax",
    from: 4550,
    pos: [0, 1.8, 6.0],
    look: [0, 1.35, 0],
    pos2: [0, 2.6, 8.8],
    look2: [0, 1.5, 0],
    fov: 44,
    fov2: 50,
    blur: 0.2,
    ease: "smooth",
  },
];

export const KICKS: Kick[] = [
  { at: 0, mag: 0.08 },
  { at: 400, mag: 0.06 },
  { at: ACT_BOUNDARIES.act2_start, mag: 0.12 },
  { at: 1200, mag: 0.06 },
  { at: ACT_BOUNDARIES.act3_start, mag: 0.1 },
  { at: 2000, mag: 0.08 },
  { at: ACT_BOUNDARIES.act4_start, mag: 0.12 },
  { at: 2850, mag: 0.08 },
  { at: ACT_BOUNDARIES.act5_start, mag: 0.1 },
  { at: ACT_BOUNDARIES.act6_start, mag: 0.14 },
  { at: 4550, mag: 0.1 },
];
