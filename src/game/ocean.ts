// The sea and the sky. The wave height is worked out the same way here on the
// CPU (so the boat, buoys and spray ride the real surface) and in the ocean's
// vertex shader (so what is drawn matches what is felt).
import * as THREE from 'three';

/** One travelling sine: direction (radians, the way it runs), length, height, speed. */
interface Swell { dir: number; length: number; height: number; speed: number }

const SWELLS: Swell[] = [
  { dir: 0.0, length: 46, height: 1.15, speed: 8.5 },
  { dir: 0.55, length: 27, height: 0.62, speed: 6.4 },
  { dir: -0.7, length: 17, height: 0.38, speed: 5.1 },
  { dir: 1.6, length: 9, height: 0.18, speed: 3.6 },
];

/** A single big sea that runs across the bay, a line of water rather than a swell. */
export interface Rogue { dirX: number; dirZ: number; front: number; height: number }

export interface SeaState {
  time: number;
  /** 0.6 calm-ish to 1.6 the worst of it. Scales every swell. */
  storm: number;
  /** The direction the swells run, radians (0 runs towards +z). */
  heading: number;
  rogue: Rogue;
}

const K: number[] = SWELLS.map((s) => (Math.PI * 2) / s.length);

/** The height of the sea at x, z. */
export function seaHeight(x: number, z: number, sea: SeaState): number {
  let h = 0;
  for (let i = 0; i < SWELLS.length; i += 1) {
    const s = SWELLS[i];
    const a = sea.heading + s.dir;
    const d = x * Math.sin(a) + z * Math.cos(a);
    h += Math.sin(d * K[i] - sea.time * s.speed * K[i]) * s.height * sea.storm;
  }
  const r = sea.rogue;
  if (r.height > 0.01) {
    const d = x * r.dirX + z * r.dirZ - r.front;
    h += r.height * Math.exp(-(d * d) / 140) * (d < 0 ? 1 : 0.75);
  }
  return h;
}

const SEA_VERTEX = `
uniform float uTime;
uniform float uStorm;
uniform float uHeading;
uniform vec4 uRogue;
uniform vec4 uSwellA[4];
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vCrest;
#include <fog_pars_vertex>
float heightAt(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 s = uSwellA[i];
    float a = uHeading + s.x;
    float k = 6.2831853 / s.y;
    float d = p.x * sin(a) + p.y * cos(a);
    h += sin(d * k - uTime * s.w * k) * s.z * uStorm;
  }
  if (uRogue.w > 0.01) {
    float d = p.x * uRogue.x + p.y * uRogue.y - uRogue.z;
    h += uRogue.w * exp(-(d * d) / 140.0) * (d < 0.0 ? 1.0 : 0.75);
  }
  return h;
}
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  float h = heightAt(world.xz);
  float e = 0.8;
  float hx = heightAt(world.xz + vec2(e, 0.0));
  float hz = heightAt(world.xz + vec2(0.0, e));
  world.y += h;
  vNormalW = normalize(vec3(h - hx, e, h - hz));
  vWorld = world.xyz;
  vCrest = h / max(0.5, uStorm * 2.2) + max(0.0, uRogue.w > 0.01 ? 0.0 : 0.0);
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const SEA_FRAGMENT = `
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSky;
uniform vec3 uSunDir;
uniform float uFlash;
uniform float uTime;
uniform vec4 uRogue;
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vCrest;
#include <fog_pars_fragment>
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main() {
  vec3 n = normalize(vNormalW);
  vec2 drift = vec2(uTime * 0.6, uTime * 0.9);
  float ripple = noise(vWorld.xz * 0.35 + drift) * 0.6 + noise(vWorld.xz * 1.1 - drift * 1.7) * 0.4;
  n = normalize(n + vec3(ripple - 0.5, 0.0, noise(vWorld.zx * 0.5 + drift) - 0.5) * 0.28);
  vec3 toEye = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(0.0, dot(n, toEye)), 4.0);
  vec3 col = mix(uDeep, uShallow, clamp(vCrest * 0.6 + 0.35, 0.0, 1.0));
  col = mix(col, uSky * (1.0 + uFlash * 3.0), clamp(fres * 0.85 + 0.05, 0.0, 1.0));
  vec3 hv = normalize(uSunDir + toEye);
  col += vec3(0.55, 0.62, 0.7) * pow(max(0.0, dot(n, hv)), 90.0) * (0.35 + uFlash * 4.0);
  float foamNoise = noise(vWorld.xz * 0.45 + drift * 0.5) * noise(vWorld.xz * 1.7 - drift);
  float foam = smoothstep(0.75, 1.25, vCrest + foamNoise * 0.7) * 0.75;
  if (uRogue.w > 0.01) {
    float d = vWorld.x * uRogue.x + vWorld.z * uRogue.y - uRogue.z;
    foam += smoothstep(14.0, 0.0, abs(d + 3.0)) * smoothstep(0.2, 0.7, foamNoise + 0.3) * min(1.0, uRogue.w / 3.0);
  }
  col = mix(col, vec3(0.58, 0.64, 0.68) * (1.0 + uFlash * 2.0), clamp(foam, 0.0, 0.7));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

const SKY_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;

const SKY_FRAGMENT = `
uniform float uTime;
uniform float uFlash;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec2 uWind;
uniform float uDawn;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 5; i++) { v += noise(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, -0.2, 1.0);
  vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.6, up));
  vec2 uv = d.xz / max(0.08, d.y + 0.25);
  float c = fbm(uv * 1.3 + uWind * uTime * 0.03);
  float c2 = fbm(uv * 3.1 - uWind * uTime * 0.05);
  float cloud = smoothstep(0.35, 0.8, c * 0.7 + c2 * 0.4);
  col = mix(col, col * 0.45, cloud);
  col += vec3(0.35, 0.42, 0.55) * smoothstep(0.55, 0.95, c2) * 0.18;
  col += vec3(0.75, 0.8, 1.0) * uFlash * (0.5 + cloud * 1.2) * smoothstep(-0.1, 0.4, up);
  col += vec3(0.5, 0.25, 0.12) * uDawn * smoothstep(0.35, -0.05, up) * (1.0 - cloud * 0.7);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Sea {
  mesh: THREE.Mesh;
  sky: THREE.Mesh;
  state: SeaState;
  /** Keep the surface under the camera and push the time, the storm and the lightning to the shaders. */
  update(followX: number, followZ: number, flash: number, windX: number, windZ: number, dawn: number): void;
}

export const FOG_COLOR = new THREE.Color(0x1b2430);

export function buildSea(quality: 'low' | 'medium' | 'high'): Sea {
  const size = 900;
  const segments = quality === 'low' ? 150 : quality === 'medium' ? 210 : 260;
  const geometry = new THREE.PlaneGeometry(size, size, segments, segments).rotateX(-Math.PI / 2);
  const swellUniform = SWELLS.map((s) => new THREE.Vector4(s.dir, s.length, s.height, s.speed));
  const uniforms = THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      uTime: { value: 0 },
      uStorm: { value: 1 },
      uHeading: { value: 0 },
      uRogue: { value: new THREE.Vector4(0, 1, 0, 0) },
      uSwellA: { value: swellUniform },
      uDeep: { value: new THREE.Color(0x07141c) },
      uShallow: { value: new THREE.Color(0x1d4250) },
      uSky: { value: new THREE.Color(0x45525e) },
      uSunDir: { value: new THREE.Vector3(-0.3, 0.6, -0.7).normalize() },
      uFlash: { value: 0 },
    },
  ]);
  const material = new THREE.ShaderMaterial({ vertexShader: SEA_VERTEX, fragmentShader: SEA_FRAGMENT, uniforms, fog: true });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  const step = size / segments;

  const skyUniforms = {
    uTime: { value: 0 },
    uFlash: { value: 0 },
    uHorizon: { value: FOG_COLOR.clone() },
    uZenith: { value: new THREE.Color(0x070a10) },
    uWind: { value: new THREE.Vector2(0, 1) },
    uDawn: { value: 0 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(900, 32, 16),
    new THREE.ShaderMaterial({ vertexShader: SKY_VERTEX, fragmentShader: SKY_FRAGMENT, uniforms: skyUniforms, side: THREE.BackSide, depthWrite: false, fog: false }),
  );
  sky.renderOrder = -10;
  sky.frustumCulled = false;

  const state: SeaState = { time: 0, storm: 1, heading: 0, rogue: { dirX: 0, dirZ: 1, front: 0, height: 0 } };
  return {
    mesh,
    sky,
    state,
    update(followX, followZ, flash, windX, windZ, dawn) {
      mesh.position.set(Math.round(followX / step) * step, 0, Math.round(followZ / step) * step);
      sky.position.set(followX, 0, followZ);
      uniforms.uTime.value = state.time;
      uniforms.uStorm.value = state.storm;
      uniforms.uHeading.value = state.heading;
      (uniforms.uRogue.value as THREE.Vector4).set(state.rogue.dirX, state.rogue.dirZ, state.rogue.front, state.rogue.height);
      uniforms.uFlash.value = flash;
      skyUniforms.uTime.value = state.time;
      skyUniforms.uFlash.value = flash;
      skyUniforms.uWind.value.set(windX, windZ);
      skyUniforms.uDawn.value = dawn;
    },
  };
}
