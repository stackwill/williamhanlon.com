// Lava-lamp background: soft wax blobs that rise, sink and merge behind the page.
// Rendered as metaballs in a tiny WebGL fragment shader at reduced resolution.

type Blob = {
  readonly color: readonly [number, number, number];
  readonly x: number; // base x, fraction of width
  readonly drift: number; // horizontal wobble, fraction of width
  readonly radius: number; // fraction of the larger viewport side
  readonly speed: number; // vertical cycle speed
  readonly phase: number;
};

const hex = (value: string): [number, number, number] => {
  const n = Number.parseInt(value.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const ochre = hex("#f3c56c");
const coral = hex("#f0a27f");
const sage = hex("#b3c9a0");
const sky = hex("#a9c8dd");
const ember = hex("#e58a5c");

const blobs: readonly Blob[] = [
  { color: ochre, x: 0.1, drift: 0.05, radius: 0.34, speed: 0.04, phase: 0.0 },
  { color: coral, x: 0.88, drift: 0.05, radius: 0.36, speed: 0.034, phase: 2.1 },
  { color: sage, x: 0.6, drift: 0.08, radius: 0.28, speed: 0.048, phase: 4.0 },
  { color: sky, x: 0.32, drift: 0.07, radius: 0.24, speed: 0.056, phase: 1.2 },
  { color: ochre, x: 0.74, drift: 0.06, radius: 0.2, speed: 0.066, phase: 5.3 },
  { color: ember, x: 0.46, drift: 0.09, radius: 0.16, speed: 0.075, phase: 3.1 },
  { color: sage, x: 0.02, drift: 0.04, radius: 0.24, speed: 0.045, phase: 2.7 },
  { color: sky, x: 0.98, drift: 0.04, radius: 0.22, speed: 0.06, phase: 0.6 },
  { color: coral, x: 0.22, drift: 0.06, radius: 0.14, speed: 0.085, phase: 4.6 },
  { color: ochre, x: 0.54, drift: 0.05, radius: 0.12, speed: 0.095, phase: 1.9 },
];

const vertexSource = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragmentSource = `
precision highp float;
#define N ${blobs.length}
uniform vec3 uBalls[N];
uniform vec3 uColors[N];
uniform float uStrength;

void main() {
  vec2 p = gl_FragCoord.xy;
  float field = 0.0;
  vec3 tint = vec3(0.0);
  float weight = 0.0;
  for (int i = 0; i < N; i++) {
    vec2 d = p - uBalls[i].xy;
    float r = uBalls[i].z;
    // Compact kernel: zero beyond r, so blobs keep clear gaps between them
    float k = max(0.0, 1.0 - dot(d, d) / (r * r));
    float f = k * k * k;
    field += f;
    // Weight colour by a sharper power so each blob keeps its own wax colour
    // and only blends in a narrow seam where blobs meet
    float w = f * f * f * f;
    tint += uColors[i] * w;
    weight += w;
  }
  vec3 color = tint / max(weight, 1e-12);
  // Wax edge: a firm body with a short soft rim
  float body = smoothstep(0.265, 0.295, field);
  // Wax shading: a lighter rim where the blob thins, a deeper core
  float depth = smoothstep(0.3, 1.1, field);
  color = mix(color * 1.05, color * 0.9, depth);
  color = min(color, vec3(1.0));
  float a = body * uStrength;
  gl_FragColor = vec4(color * a, a);
}
`;

const compile = (gl: WebGLRenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
};

export const startLavaLamp = () => {
  const canvas = document.createElement("canvas");
  canvas.className = "lava-lamp";
  canvas.setAttribute("aria-hidden", "true");

  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return;

  const vs = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return;

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const ballsLocation = gl.getUniformLocation(program, "uBalls");
  const colorsLocation = gl.getUniformLocation(program, "uColors");
  const strengthLocation = gl.getUniformLocation(program, "uStrength");

  gl.uniform3fv(colorsLocation, new Float32Array(blobs.flatMap((blob) => blob.color)));
  gl.uniform1f(strengthLocation, 0.7);

  document.body.prepend(canvas);

  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  const balls = new Float32Array(blobs.length * 3);
  let width = 0;
  let height = 0;

  const resize = () => {
    width = Math.max(1, Math.round(window.innerWidth * scale));
    height = Math.max(1, Math.round(window.innerHeight * scale));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  };

  const draw = (seconds: number) => {
    const size = Math.max(width, height);

    blobs.forEach((blob, index) => {
      const cycle = seconds * blob.speed + blob.phase;
      // Rise and sink through the full height, slowing near the ends like warm wax
      const y = 0.5 - 0.62 * Math.cos(cycle);
      const x = blob.x + blob.drift * Math.sin(cycle * 1.7 + blob.phase * 2.0);
      const breathe = 1 + 0.12 * Math.sin(cycle * 2.3 + index);
      balls[index * 3] = x * width;
      balls[index * 3 + 1] = y * height;
      balls[index * 3 + 2] = blob.radius * size * breathe;
    });

    gl.uniform3fv(ballsLocation, balls);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  resize();
  window.addEventListener("resize", resize);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const start = performance.now();
  let lastFrame = 0;
  let frame = 0;

  const loop = (now: number) => {
    frame = window.requestAnimationFrame(loop);
    if (now - lastFrame < 33) return; // ~30fps is plenty for wax
    lastFrame = now;
    draw((now - start) / 1000 + 40);
  };

  const sync = () => {
    window.cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      draw(40);
    } else {
      frame = window.requestAnimationFrame(loop);
    }
  };

  window.addEventListener("resize", () => {
    if (reducedMotion.matches) draw(40);
  });
  reducedMotion.addEventListener("change", sync);
  sync();
};
