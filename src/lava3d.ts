// 3D lava lamp: real metaball geometry (marching cubes) lit like soft wax.
// Loaded lazily after the page so three.js never blocks first paint.

import {
  Color,
  HemisphereLight,
  DirectionalLight,
  MeshPhysicalMaterial,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  NoToneMapping,
  WebGLRenderer,
} from "three";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

type Wax = {
  readonly color: string;
  readonly u: number; // base x across the viewport, 0..1
  readonly drift: number; // sideways wobble, fraction of viewport width
  readonly depth: number; // base z inside the lamp, 0..1
  readonly radius: number; // surface radius, fraction of the lamp's long side
  readonly speed: number; // rise/sink cycle speed
  readonly phase: number;
};

const wax: readonly Wax[] = [
  { color: "#f3c56c", u: 0.1, drift: 0.05, depth: 0.45, radius: 0.17, speed: 0.04, phase: 0.0 },
  { color: "#f0a27f", u: 0.88, drift: 0.05, depth: 0.55, radius: 0.18, speed: 0.034, phase: 2.1 },
  { color: "#b3c9a0", u: 0.6, drift: 0.08, depth: 0.4, radius: 0.14, speed: 0.048, phase: 4.0 },
  { color: "#a9c8dd", u: 0.32, drift: 0.07, depth: 0.6, radius: 0.13, speed: 0.056, phase: 1.2 },
  { color: "#f3c56c", u: 0.74, drift: 0.06, depth: 0.5, radius: 0.11, speed: 0.066, phase: 5.3 },
  { color: "#e58a5c", u: 0.46, drift: 0.09, depth: 0.42, radius: 0.085, speed: 0.075, phase: 3.1 },
  { color: "#b3c9a0", u: 0.03, drift: 0.04, depth: 0.58, radius: 0.13, speed: 0.045, phase: 2.7 },
  { color: "#a9c8dd", u: 0.97, drift: 0.04, depth: 0.48, radius: 0.12, speed: 0.06, phase: 0.6 },
  { color: "#f0a27f", u: 0.22, drift: 0.06, depth: 0.52, radius: 0.075, speed: 0.085, phase: 4.6 },
  { color: "#f3c56c", u: 0.54, drift: 0.05, depth: 0.46, radius: 0.065, speed: 0.095, phase: 1.9 },
];

// Field shape: strength / d^2 - SUBTRACT, surface where the field equals ISOLATION.
const SUBTRACT = 6;
const ISOLATION = 20;
// At the surface a lone ball's colour weight is ~0.53, so lift colours to compensate.
const COLOR_LIFT = 1.5;
// The lamp volume extends past the viewport so blobs are never sliced flat at the edges.
const OVERSCAN = 1.4;

export const startLavaLamp3D = () => {
  const canvas = document.createElement("canvas");
  canvas.className = "lava-lamp lava-lamp--3d";
  canvas.setAttribute("aria-hidden", "true");

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NoToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  // Soft, bright studio light: warm from above, a cool bounce from below
  scene.add(new HemisphereLight(0xfff6ea, 0xe9e2f0, 1.35));
  const key = new DirectionalLight(0xffffff, 1.1);
  key.position.set(-0.6, 1, 0.9);
  scene.add(key);
  const rim = new DirectionalLight(0xffe2c8, 0.5);
  rim.position.set(0.8, -0.4, 0.6);
  scene.add(rim);

  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
  camera.position.set(0, 0, 10);

  const material = new MeshPhysicalMaterial({
    vertexColors: true,
    roughness: 0.42,
    metalness: 0,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
    sheen: 0.25,
    sheenRoughness: 0.6,
    sheenColor: new Color(0xffffff),
    envMapIntensity: 0.4,
  });

  const isSmall = window.matchMedia("(max-width: 42rem)").matches;
  let resolution = isSmall ? 36 : 56;
  let lamp = new MarchingCubes(resolution, material, false, true, 120000);
  lamp.isolation = ISOLATION;
  scene.add(lamp);

  const colors = wax.map((blob) => {
    const c = new Color(blob.color);
    return new Color(c.r * COLOR_LIFT, c.g * COLOR_LIFT, c.b * COLOR_LIFT);
  });

  let aspect = 1;
  let span = 1; // half-size of the lamp cube in world units

  const resize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    aspect = width / height;
    renderer.setSize(width, height, false);
    camera.left = -aspect;
    camera.right = aspect;
    camera.top = 1;
    camera.bottom = -1;
    camera.updateProjectionMatrix();
    // Cube covers the viewport; blobs are placed only in its visible band
    span = Math.max(aspect, 1) * OVERSCAN;
    lamp.scale.setScalar(span);
  };

  const fill = (seconds: number) => {
    const visibleX = aspect / span;
    const visibleY = 1 / span;
    lamp.reset();

    wax.forEach((blob, index) => {
      const cycle = seconds * blob.speed + blob.phase;
      // Rise and sink through the full height, slowing near the ends like warm wax
      const v = 0.5 - 0.62 * Math.cos(cycle);
      const u = blob.u + blob.drift * Math.sin(cycle * 1.7 + blob.phase * 2);
      const w = blob.depth + 0.08 * Math.sin(cycle * 1.3 + index);
      const breathe = 1 + 0.1 * Math.sin(cycle * 2.3 + index);
      const radius = (blob.radius / OVERSCAN) * breathe;
      const strength = radius * radius * (SUBTRACT + ISOLATION);

      lamp.addBall(
        0.5 + (u - 0.5) * visibleX,
        0.5 + (v - 0.5) * visibleY,
        w,
        strength,
        SUBTRACT,
        colors[index]
      );
    });

    lamp.update();
    // A very slow sway so the light rolls across the wax
    lamp.rotation.y = 0.12 * Math.sin(seconds * 0.05);
    lamp.rotation.x = 0.06 * Math.sin(seconds * 0.037);
    renderer.render(scene, camera);
  };

  // Drop the mesh resolution once if this device can't keep up
  const downgrade = () => {
    if (resolution <= 36) return;
    resolution = 36;
    scene.remove(lamp);
    lamp.geometry.dispose();
    lamp = new MarchingCubes(resolution, material, false, true, 60000);
    lamp.isolation = ISOLATION;
    lamp.scale.setScalar(span);
    scene.add(lamp);
  };

  resize();
  document.body.prepend(canvas);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const start = performance.now();
  const offset = 40;
  let frame = 0;
  let last = 0;
  let slowFrames = 0;

  const loop = (now: number) => {
    frame = window.requestAnimationFrame(loop);
    if (now - last < 33) return; // ~30fps is plenty for wax
    const t0 = performance.now();
    last = now;
    fill((now - start) / 1000 + offset);
    const cost = performance.now() - t0;
    slowFrames = cost > 24 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 20) {
      slowFrames = 0;
      downgrade();
    }
  };

  const sync = () => {
    window.cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      fill(offset);
    } else {
      frame = window.requestAnimationFrame(loop);
    }
  };

  window.addEventListener("resize", () => {
    resize();
    if (reducedMotion.matches) fill(offset);
  });
  reducedMotion.addEventListener("change", sync);

  sync();
  requestAnimationFrame(() => canvas.classList.add("is-ready"));
};
