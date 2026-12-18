// Salvage: crates of ship's stores washed off a wreck, drifting among the
// rocks. Each carries a strobe so it can be found in the dark. Sail through
// one to take it aboard (a spare patch for the hull). They drift downwind,
// and a waterspout drags them in and swallows them, so a crate near a spout
// has to be taken quickly or lost. A lost crate washes up somewhere else later.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { seaHeight, type SeaState } from './ocean';
import type { Collider } from './bay';
import { SPOUT_CORE, SPOUT_REACH, type Spout } from './spouts';
import { glowTexture, weatheredTexture, woodTexture } from './textures';

export interface Crate {
  x: number;
  z: number;
  vx: number;
  vz: number;
  alive: boolean;
  /** Seconds until a lost or taken crate washes up again; negative for never. */
  back: number;
  /** 0 when it appears, rising to 1. */
  grown: number;
  seed: number;
  group: THREE.Group;
  halo: THREE.Sprite;
  lamp: THREE.PointLight;
}

/** How close the hull must pass to take a crate aboard. */
export const PICKUP_RANGE = 4.6;

export class Salvage {
  readonly list: Crate[] = [];
  /** Where crates were swallowed by a spout this step, for spray. */
  readonly lost: Array<{ x: number; z: number }> = [];
  private scene: THREE.Scene;
  private box: THREE.BoxGeometry;
  private boxMaterial: THREE.MeshStandardMaterial;
  private bandMaterial: THREE.MeshStandardMaterial;
  private strobeMaterial: THREE.MeshStandardMaterial;
  private haloMaterial: THREE.SpriteMaterial;
  private band: THREE.BoxGeometry;
  private pole: THREE.CylinderGeometry;
  private bulb: THREE.SphereGeometry;
  private lights: boolean;

  constructor(kit: Kit, scene: THREE.Scene) {
    this.scene = scene;
    this.lights = kit.quality !== 'low';
    this.box = new THREE.BoxGeometry(1.8, 1.2, 1.3);
    this.band = new THREE.BoxGeometry(1.86, 0.22, 1.36);
    this.pole = new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6).translate(0, 0.8, 0);
    this.bulb = new THREE.SphereGeometry(0.16, 10, 8);
    this.boxMaterial = new THREE.MeshStandardMaterial({ map: woodTexture(kit, '#7a5a34'), roughness: 0.85 });
    this.bandMaterial = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#d8642a', 31), roughness: 0.5, emissive: 0x3a1004 });
    this.strobeMaterial = new THREE.MeshStandardMaterial({ color: 0xbfe6ff, emissive: 0x9fd8ff, emissiveIntensity: 4 });
    this.haloMaterial = new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0x9fd8ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.8 });
  }

  private build(): Crate {
    const group = new THREE.Group();
    const box = new THREE.Mesh(this.box, this.boxMaterial);
    box.castShadow = true;
    const b1 = new THREE.Mesh(this.band, this.bandMaterial);
    b1.position.y = 0.25;
    const b2 = new THREE.Mesh(this.band, this.bandMaterial);
    b2.position.y = -0.25;
    const pole = new THREE.Mesh(this.pole, this.bandMaterial);
    pole.position.set(0.6, 0.6, 0);
    const bulb = new THREE.Mesh(this.bulb, this.strobeMaterial);
    bulb.position.set(0.6, 2.25, 0);
    const halo = new THREE.Sprite(this.haloMaterial.clone());
    halo.position.copy(bulb.position);
    halo.scale.setScalar(4);
    const lamp = new THREE.PointLight(0x9fd8ff, 0, 18, 2);
    lamp.position.copy(bulb.position);
    group.add(box, b1, b2, pole, bulb, halo);
    if (this.lights) group.add(lamp);
    this.scene.add(group);
    return { x: 0, z: 0, vx: 0, vz: 0, alive: false, back: -1, grown: 0, seed: Math.random() * 100, group, halo, lamp };
  }

  /** Put out `count` crates, placed by `place`. */
  reset(count: number, place: (out: THREE.Vector2) => boolean): void {
    while (this.list.length < count) this.list.push(this.build());
    const spot = new THREE.Vector2();
    for (let i = 0; i < this.list.length; i += 1) {
      const c = this.list[i];
      c.alive = false;
      c.back = -1;
      c.group.visible = false;
      if (i < count && place(spot)) this.appear(c, spot.x, spot.y);
    }
  }

  private appear(c: Crate, x: number, z: number): void {
    c.x = x;
    c.z = z;
    c.vx = 0;
    c.vz = 0;
    c.alive = true;
    c.back = -1;
    c.grown = 0;
    c.group.visible = true;
  }

  /** Taken aboard or lost: gone for now, back in `after` seconds (negative: not this run). */
  remove(c: Crate, after: number): void {
    c.alive = false;
    c.back = after;
    c.group.visible = false;
  }

  update(dt: number, time: number, sea: SeaState, windX: number, windZ: number, spouts: Spout[], colliders: Collider[], place: (out: THREE.Vector2) => boolean): void {
    this.lost.length = 0;
    const spot = new THREE.Vector2();
    for (const c of this.list) {
      if (!c.alive) {
        if (c.back > 0) {
          c.back -= dt;
          if (c.back <= 0 && place(spot)) this.appear(c, spot.x, spot.y);
          else if (c.back <= 0) c.back = 5;
        }
        continue;
      }
      c.grown = Math.min(1, c.grown + dt);
      // Downwind, slowly, and into any spout that reaches it.
      let ax = windX * 0.9;
      let az = windZ * 0.9;
      let swallowed = false;
      for (const s of spouts) {
        const dx = s.x - c.x;
        const dz = s.z - c.z;
        const d = Math.hypot(dx, dz) || 0.001;
        const reach = SPOUT_REACH * 1.3;
        if (d > reach) continue;
        const k = (1 - d / reach) * s.grown;
        ax += (dx / d) * k * 9 + (-dz / d) * k * 6;
        az += (dz / d) * k * 9 + (dx / d) * k * 6;
        if (d < SPOUT_CORE * 0.6 && s.grown > 0.5) swallowed = true;
      }
      if (swallowed) {
        this.lost.push({ x: c.x, z: c.z });
        this.remove(c, 22);
        continue;
      }
      c.vx += (ax - c.vx) * Math.min(1, dt * 0.8);
      c.vz += (az - c.vz) * Math.min(1, dt * 0.8);
      c.x += c.vx * dt;
      c.z += c.vz * dt;
      for (const r of colliders) {
        const dx = c.x - r.x;
        const dz = c.z - r.z;
        const reach = r.r + 1.4;
        const d = Math.hypot(dx, dz);
        if (d < reach && d > 0.001) { c.x = r.x + (dx / d) * reach; c.z = r.z + (dz / d) * reach; c.vx *= 0.3; c.vz *= 0.3; }
      }
      const h = seaHeight(c.x, c.z, sea);
      const hx = seaHeight(c.x + 1, c.z, sea);
      const hz = seaHeight(c.x, c.z + 1, sea);
      c.group.position.set(c.x, h - 0.15, c.z);
      c.group.rotation.set(Math.atan2(hz - h, 1) * 0.8, time * 0.3 + c.seed, -Math.atan2(hx - h, 1) * 0.8);
      c.group.scale.setScalar(0.3 + c.grown * 0.7);
      // A strobe: two quick blinks a second and a half.
      const phase = (time + c.seed) % 1.5;
      const blink = phase < 0.08 || (phase > 0.22 && phase < 0.3) ? 1 : 0.15;
      c.halo.material.opacity = 0.25 + blink * 0.75;
      c.halo.scale.setScalar(3 + blink * 3);
      c.lamp.intensity = blink * 14;
    }
  }

  /** The nearest live crate within `range` of x, z, or null. */
  nearest(x: number, z: number, range: number): Crate | null {
    let best: Crate | null = null;
    let bestD = range;
    for (const c of this.list) {
      if (!c.alive || c.grown < 0.5) continue;
      const d = Math.hypot(c.x - x, c.z - z);
      if (d < bestD) { bestD = d; best = c; }
    }
    return best;
  }
}
