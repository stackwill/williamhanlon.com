// Lava-lamp background: soft wax blobs that rise, sink and merge behind the page.
// Metaballs in a WebGL2 fragment shader at full device resolution, with
// perceptual (OKLab) colour mixing, soft wax shading, an organic edge wobble
// and a fine dither so the soft gradients never band. Speeds are incommensurate,
// so the motion never visibly repeats.

type Blob = {
  readonly color: string;
  readonly x: number; // base x, fraction of width
  readonly drift: number; // sideways wobble, fraction of width
  readonly radius: number; // fraction of the larger viewport side
  readonly speed: number; // vertical cycle speed (rad/s)
  readonly phase: number;
};

const blobs: readonly Blob[] = [
  { color: "#f3c56c", x: 0.12, drift: 0.06, radius: 0.2, speed: 0.045, phase: 0.0 },
  { color: "#f0a27f", x: 0.86, drift: 0.05, radius: 0.22, speed: 0.038, phase: 2.1 },
  { color: "#b3c9a0", x: 0.62, drift: 0.08, radius: 0.17, speed: 0.052, phase: 4.0 },
  { color: "#a9c8dd", x: 0.3, drift: 0.07, radius: 0.15, speed: 0.06, phase: 1.2 },
  { color: "#f3c56c", x: 0.74, drift: 0.06, radius: 0.13, speed: 0.07, phase: 5.3 },
  { color: "#e58a5c", x: 0.45, drift: 0.09, radius: 0.1, speed: 0.08, phase: 3.1 },
  { color: "#b3c9a0", x: 0.04, drift: 0.04, radius: 0.14, speed: 0.05, phase: 2.7 },
  { color: "#a9c8dd", x: 0.96, drift: 0.04, radius: 0.12, speed: 0.065, phase: 0.6 },
];

const N = blobs.length;

const vertexSource = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragmentSource = `#version 300 es
precision highp float;
#define N ${N}
uniform vec3 uBalls[N];   // x, y, radius in device pixels
uniform vec3 uColors[N];  // OKLab
uniform float uStrength;
uniform float uTime;
uniform float uScale;     // device pixels per CSS pixel
uniform float uTilt;      // converts field gradient into surface slope
out vec4 outColor;

// --- colour: mix in OKLab so merges stay clean and vivid ---
vec3 oklabToLinear(vec3 c) {
  float l_ = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m_ = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s_ = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  float l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
   -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
   -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// --- smooth value noise for the organic edge wobble ---
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

void main() {
  vec2 p = gl_FragCoord.xy;

  // Warp space slightly so wax edges ripple instead of staying perfect circles
  vec2 q = p / (uScale * 220.0);
  vec2 warp = vec2(noise(q + vec2(0.0, uTime * 0.05)), noise(q + vec2(5.2, -uTime * 0.04))) - 0.5;
  p += warp * 26.0 * uScale;

  float field = 0.0;
  vec2 grad = vec2(0.0);
  vec3 lab = vec3(0.0);
  float weight = 0.0;

  for (int i = 0; i < N; i++) {
    vec2 d = p - uBalls[i].xy;
    float r = uBalls[i].z;
    // Compact kernel: zero beyond r, so blobs keep clean gaps between them
    float k = max(0.0, 1.0 - dot(d, d) / (r * r));
    float f = k * k * k;
    field += f;
    grad += -6.0 * k * k * d / (r * r);
    // Colour weighted toward the nearest wax, blended softly where blobs meet
    float w = f * f;
    lab += uColors[i] * w;
    weight += w;
  }

  // Soft wax edge (the look you liked), now at full resolution
  float body = smoothstep(0.24, 0.32, field);
  if (body <= 0.0) { outColor = vec4(0.0); return; }

  vec3 base = lab / max(weight, 1e-6);

  // Pseudo-normal from the field gradient: gentle top-left light, soft shade
  vec3 n = normalize(vec3(-grad * uTilt, 1.0));
  vec3 light = normalize(vec3(-0.45, 0.6, 0.66));
  float diffuse = clamp(dot(n, light), 0.0, 1.0);
  float lift = (diffuse - 0.75) * 0.12;                 // lighten lit side, deepen far side
  float sheen = pow(clamp(dot(n, normalize(light + vec3(0, 0, 1))), 0.0, 1.0), 24.0) * 0.06;
  base.x += lift + sheen;
  base.yz *= 1.0 + 0.08 * (1.0 - diffuse);              // shadow side a touch richer

  vec3 color = linearToSrgb(oklabToLinear(base));

  // Fine triangular dither so soft gradients never band
  float dither = (hash(gl_FragCoord.xy + fract(uTime) * 61.0) + hash(gl_FragCoord.yx * 1.31) - 1.0) / 255.0;
  color += dither;

  float a = body * uStrength;
  outColor = vec4(color * a, a);
}
`;

// sRGB hex -> OKLab
const toOklab = (value: string): [number, number, number] => {
  const n = Number.parseInt(value.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((channel) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363015719 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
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

  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false, alpha: true });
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
  const timeLocation = gl.getUniformLocation(program, "uTime");
  const scaleLocation = gl.getUniformLocation(program, "uScale");
  const tiltLocation = gl.getUniformLocation(program, "uTilt");
  gl.uniform3fv(gl.getUniformLocation(program, "uColors"), new Float32Array(blobs.flatMap((blob) => toOklab(blob.color))));
  gl.uniform1f(gl.getUniformLocation(program, "uStrength"), 0.7);

  document.body.prepend(canvas);

  const balls = new Float32Array(N * 3);
  let width = 0;
  let height = 0;
  let scale = 1;

  const resize = () => {
    scale = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.round(window.innerWidth * scale));
    height = Math.max(1, Math.round(window.innerHeight * scale));
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    gl.uniform1f(scaleLocation, scale);
    gl.uniform1f(tiltLocation, Math.max(width, height) * 0.05);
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
    gl.uniform1f(timeLocation, seconds);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  resize();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const start = performance.now();
  let frame = 0;

  const loop = (now: number) => {
    frame = window.requestAnimationFrame(loop);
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
    resize();
    if (reducedMotion.matches) draw(40);
  });
  reducedMotion.addEventListener("change", sync);
  sync();
};
