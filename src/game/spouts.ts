// Waterspouts: spinning columns of sea and cloud that wander downwind across
// the bay, drag a boat towards them and fill it if they catch it.
import * as THREE from 'three';
import { BAY_RADIUS } from './bay';

const VERTEX = `
uniform float uTime;
uniform float uSeed;
varying vec2 vUv;
varying float vRim;
void main() {
  vUv = uv;
  vec3 p = position;
  float k = p.y / 60.0;
  p.x += sin(p.y * 0.06 + uTime * 0.9 + uSeed) * k * 7.0;
  p.z += cos(p.y * 0.05 + uTime * 0.7 + uSeed) * k * 5.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec3 n = normalize(normalMatrix * normal);
  vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
uniform float uTime;
uniform float uFlash;
uniform float uFade;
varying vec2 vUv;
varying float vRim;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 15731.743); }
void main() {
  float spin = vUv.x * 18.0 + vUv.y * 9.0 - uTime * 3.5;
  float streak = 0.5 + 0.5 * sin(spin) * sin(spin * 0.37 + 1.3);
  float grain = hash(floor(vec2(vUv.x * 60.0 + uTime * 8.0, vUv.y * 40.0)));
  float body = (0.35 + streak * 0.5 + grain * 0.15) * (0.4 + vRim * 0.6);
  float ends = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
  vec3 col = mix(vec3(0.22, 0.26, 0.3), vec3(0.62, 0.68, 0.72), streak) * (1.0 + uFlash * 2.5);
  gl_FragColor = vec4(col, body * ends * 0.75 * uFade);
  #include <colorspace_fragment>
}`;

export interface Spout {
  x: number;
  z: number;
  vx: number;
  vz: number;
  /** Grows in when it forms, 0 to 1. */
  grown: number;
  group: THREE.Group;
  material: THREE.ShaderMaterial;
  seed: number;
}

/** How far a spout reaches, and the core that fills a boat. */
export const SPOUT_REACH = 48;
export const SPOUT_CORE = 9;

export class Spouts {
  readonly list: Spout[] = [];
  private scene: THREE.Scene;
  private geometry: THREE.BufferGeometry;
  private cloud: THREE.BufferGeometry;
  private cloudMaterial: THREE.MeshStandardMaterial;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.geometry = new THREE.CylinderGeometry(10, 1.8, 62, 28, 24, true).translate(0, 30, 0);
    this.cloud = new THREE.SphereGeometry(1, 20, 10);
    this.cloudMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1f26, roughness: 1, transparent: true, opacity: 0.85, depthWrite: false });
  }

  spawn(x: number, z: number): void {
    const seed = Math.random() * 100;
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: { uTime: { value: 0 }, uSeed: { value: seed }, uFlash: { value: 0 }, uFade: { value: 0 } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const group = new THREE.Group();
    const funnel = new THREE.Mesh(this.geometry, material);
    funnel.frustumCulled = false;
    const cap = new THREE.Mesh(this.cloud, this.cloudMaterial);
    cap.scale.set(22, 5, 22);
    cap.position.y = 60;
    group.add(funnel, cap);
    group.position.set(x, 0, z);
    group.scale.setScalar(0.01);
    this.scene.add(group);
    this.list.push({ x, z, vx: 0, vz: 0, grown: 0, group, material, seed });
  }

  clear(): void {
    for (const s of this.list) {
      this.scene.remove(s.group);
      s.material.dispose();
    }
    this.list.length = 0;
  }

  /**
   * Move them on. They ride the wind, wander, keep off the harbour, and when
   * the storm is at its worst lean towards the boat.
   */
  update(dt: number, time: number, windX: number, windZ: number, boatX: number, boatZ: number, hunt: number, flash: number): void {
    for (const s of this.list) {
      s.grown = Math.min(1, s.grown + dt * 0.25);
      const wander = time * 0.13 + s.seed;
      let ax = windX * 2.2 + Math.sin(wander) * 3.2;
      let az = windZ * 2.2 + Math.cos(wander * 1.3) * 3.2;
      const dx = boatX - s.x;
      const dz = boatZ - s.z;
      const d = Math.hypot(dx, dz) || 1;
      if (d < 140) { ax += (dx / d) * hunt * 3; az += (dz / d) * hunt * 3; }
      const fromCentre = Math.hypot(s.x, s.z);
      if (fromCentre > BAY_RADIUS - 50) { ax -= (s.x / fromCentre) * 8; az -= (s.z / fromCentre) * 8; }
      if (s.z > 170) az -= 8;
      s.vx += (ax - s.vx) * Math.min(1, dt * 0.6);
      s.vz += (az - s.vz) * Math.min(1, dt * 0.6);
      s.x += s.vx * dt;
      s.z += s.vz * dt;
      s.group.position.set(s.x, 0, s.z);
      s.group.scale.setScalar(0.2 + s.grown * 0.8);
      s.group.rotation.y = time * 0.6 + s.seed;
      s.material.uniforms.uTime.value = time + s.seed;
      s.material.uniforms.uFlash.value = flash;
      s.material.uniforms.uFade.value = s.grown;
    }
  }

  /** The pull on a boat at x, z (units a second, towards the nearest spout) and how deep it is in a core, 0 to 1. */
  pull(x: number, z: number, out: THREE.Vector2): number {
    out.set(0, 0);
    let core = 0;
    for (const s of this.list) {
      const dx = s.x - x;
      const dz = s.z - z;
      const d = Math.hypot(dx, dz) || 0.001;
      if (d > SPOUT_REACH) continue;
      const k = (1 - d / SPOUT_REACH) * s.grown;
      // Drawn in, and swung around the column.
      out.x += (dx / d) * k * 7 + (-dz / d) * k * 5;
      out.y += (dz / d) * k * 7 + (dx / d) * k * 5;
      if (d < SPOUT_CORE) core = Math.max(core, (1 - d / SPOUT_CORE) * s.grown);
    }
    return core;
  }

  /** Distance to the nearest spout, for sound and warnings. */
  nearest(x: number, z: number): number {
    let best = Infinity;
    for (const s of this.list) best = Math.min(best, Math.hypot(s.x - x, s.z - z));
    return best;
  }
}
