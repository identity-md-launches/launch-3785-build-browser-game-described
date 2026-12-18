// The bay: cliffs around it, rocks in it, the harbour on its south shore, the
// three dead buoys, the lights of the town, the rain and the lightning.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { seaHeight, type SeaState } from './ocean';
import { bandTexture, fadeTexture, glowTexture, rockTexture, seeded, slateTexture, stoneTexture, turfTexture, weatheredTexture, windowTexture, woodTexture } from './textures';

export const BAY_RADIUS = 330;
/** The shore of the town: anything south of this is land. */
export const SHORE_Z = 298;
export const START = { x: 0, z: 225, heading: -2.0 };
/** The basin inside the breakwaters, where a run ends well. */
export const BASIN = { x: 0, z: 281, halfWidth: 56, from: 262 };
export const MOUTH = { x: 0, z: 255 };

export interface Collider { x: number; z: number; r: number; wall: boolean }

export interface Buoy {
  name: string;
  x: number;
  z: number;
  lit: boolean;
  /** 0 dark, rising to 1 once lit. */
  glow: number;
  group: THREE.Group;
  lamp: THREE.MeshStandardMaterial;
  light: THREE.PointLight;
  halo: THREE.Sprite;
  shaft: THREE.Mesh;
}

export interface Bay {
  colliders: Collider[];
  buoys: Buoy[];
  moon: THREE.DirectionalLight;
  lightning: THREE.DirectionalLight;
  lantern: THREE.PointLight;
  reset(): void;
  update(dt: number, time: number, sea: SeaState, focus: THREE.Vector3, camera: THREE.Camera, wind: THREE.Vector2, rain: number, flash: number): void;
}

const BUOY_SPOTS: Array<{ name: string; x: number; z: number }> = [
  { name: 'Gull Ledge', x: -140, z: -20 },
  { name: 'Eastern Teeth', x: 132, z: -150 },
  { name: 'Far Mark', x: -32, z: -262 },
];

function rockGeometry(seed: number): THREE.BufferGeometry {
  const geometry = new THREE.IcosahedronGeometry(1, 3);
  const rand = seeded(seed);
  const bumps = Array.from({ length: 6 }, () => ({ x: rand() * 2 - 1, y: rand() * 2 - 1, z: rand() * 2 - 1, s: 0.15 + rand() * 0.25 }));
  const pos = geometry.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 1) {
    v.fromBufferAttribute(pos, i);
    let k = 1;
    for (const b of bumps) k += Math.max(0, v.x * b.x + v.y * b.y + v.z * b.z) * b.s;
    k += Math.sin(v.x * 7 + seed) * 0.05 + Math.sin(v.z * 9 - seed) * 0.05;
    v.multiplyScalar(k);
    if (v.y < -0.2) v.y = -0.2 + (v.y + 0.2) * 0.4;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function buildBay(kit: Kit, scene: THREE.Scene): Bay {
  const colliders: Collider[] = [];
  const rand = seeded(2024);
  const shadows = kit.quality !== 'low';

  // ---- light ------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0x5d6c7c, 0x0a1016, 1.1));
  const moon = new THREE.DirectionalLight(0xa8b8d0, 1.25);
  moon.position.set(-40, 80, -60);
  moon.castShadow = shadows;
  const mapSize = kit.quality === 'high' ? 2048 : 1024;
  moon.shadow.mapSize.set(mapSize, mapSize);
  const sc = moon.shadow.camera;
  sc.left = -45; sc.right = 45; sc.top = 45; sc.bottom = -45; sc.near = 10; sc.far = 220;
  moon.shadow.bias = -0.0008;
  moon.shadow.normalBias = 0.04;
  scene.add(moon, moon.target);
  const lightning = new THREE.DirectionalLight(0xd8e4ff, 0);
  lightning.position.set(60, 120, -80);
  scene.add(lightning, lightning.target);
  const lantern = new THREE.PointLight(0xffb866, 14, 22, 1.6);
  scene.add(lantern);

  // ---- rocks -------------------------------------------------------------
  const rockMap = rockTexture(kit);
  const rockMaterial = new THREE.MeshStandardMaterial({ map: rockMap, color: 0x8a8f96, roughness: 0.82, metalness: 0.05, flatShading: true });
  const rockShapes = [rockGeometry(1), rockGeometry(2), rockGeometry(3), rockGeometry(4)];
  const foamMaterial = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0xcfd8dc, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
  const foamGeometry = new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2);
  const foams: THREE.Mesh[] = [];
  const clearOf = (x: number, z: number, r: number): boolean => {
    if (Math.hypot(x, z) > BAY_RADIUS - 20 - r) return false;
    if (Math.abs(x) < 46 && z > 150) return false; // the way out of the harbour
    if (z > SHORE_Z - 60 && Math.abs(x) < 100) return false;
    for (const b of BUOY_SPOTS) if (Math.hypot(b.x - x, b.z - z) < 24 + r) return false;
    for (const c of colliders) if (Math.hypot(c.x - x, c.z - z) < c.r + r + 6) return false;
    return true;
  };
  const addRock = (x: number, z: number, r: number) => {
    const mesh = new THREE.Mesh(rockShapes[Math.floor(rand() * rockShapes.length)], rockMaterial);
    mesh.scale.set(r, r * (0.7 + rand() * 0.9), r * (0.8 + rand() * 0.4));
    mesh.rotation.y = rand() * Math.PI * 2;
    mesh.position.set(x, -0.8, z);
    mesh.castShadow = shadows;
    mesh.receiveShadow = shadows;
    scene.add(mesh);
    const foam = new THREE.Mesh(foamGeometry, foamMaterial);
    foam.scale.setScalar(r * 2.1);
    foam.position.set(x, 0.3, z);
    foam.renderOrder = 2;
    scene.add(foam);
    foams.push(foam);
    colliders.push({ x, z, r: r * 0.92, wall: false });
  };
  // Each buoy sits on a reef: a broken ring of rocks around it, with gaps to come in by.
  for (const b of BUOY_SPOTS) {
    const turns = 5;
    const skip = Math.floor(rand() * turns);
    for (let i = 0; i < turns; i += 1) {
      if (i === skip || i === (skip + 2) % turns) continue;
      const a = (i / turns) * Math.PI * 2 + rand() * 0.4;
      const d = 30 + rand() * 9;
      addRock(b.x + Math.cos(a) * d, b.z + Math.sin(a) * d, 4 + rand() * 3);
    }
  }
  // Scattered ledges across the bay.
  let placed = 0;
  for (let attempt = 0; attempt < 900 && placed < 46; attempt += 1) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * (BAY_RADIUS - 30);
    const x = Math.sin(a) * d;
    const z = Math.cos(a) * d;
    const r = 3 + rand() * 7;
    if (!clearOf(x, z, r)) continue;
    addRock(x, z, r);
    placed += 1;
    // A smaller one beside it, often.
    if (rand() < 0.6) {
      const ox = x + (rand() - 0.5) * r * 3.2;
      const oz = z + (rand() - 0.5) * r * 3.2;
      const rr = 1.8 + rand() * 2.5;
      if (clearOf(ox, oz, rr)) addRock(ox, oz, rr);
    }
  }

  // ---- cliffs around the bay ---------------------------------------------
  const cliffMaterial = new THREE.MeshStandardMaterial({ map: rockMap, color: 0x6f757c, roughness: 0.9, flatShading: true, side: THREE.DoubleSide });
  const gap = 0.46;
  const cliffGeometry = new THREE.CylinderGeometry(BAY_RADIUS + 18, BAY_RADIUS + 34, 70, 140, 10, true, gap, Math.PI * 2 - gap * 2);
  {
    const pos = cliffGeometry.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i += 1) {
      v.fromBufferAttribute(pos, i);
      const a = Math.atan2(v.x, v.z);
      const n = Math.sin(a * 23) * 4 + Math.sin(a * 57 + v.y * 0.2) * 2.5 + Math.sin(v.y * 0.3 + a * 11) * 3;
      const k = 1 + n / BAY_RADIUS;
      pos.setXYZ(i, v.x * k, v.y + Math.sin(a * 7) * 8, v.z * k);
    }
    cliffGeometry.computeVertexNormals();
  }
  const cliffs = new THREE.Mesh(cliffGeometry, cliffMaterial);
  cliffs.position.y = 22;
  cliffs.receiveShadow = shadows;
  scene.add(cliffs);

  // ---- the town and the harbour ------------------------------------------
  const land = new THREE.Mesh(new THREE.BoxGeometry(340, 10, 140), new THREE.MeshStandardMaterial({ map: turfTexture(kit), color: 0x9aa39a, roughness: 1 }));
  land.position.set(0, -1.5, SHORE_Z + 70);
  land.receiveShadow = shadows;
  scene.add(land);
  const stone = stoneTexture(kit);
  const wallMaterial = new THREE.MeshStandardMaterial({ map: stone, roughness: 0.85, color: 0x9aa0a6 });
  const wall = (x1: number, z1: number, x2: number, z2: number) => {
    const length = Math.hypot(x2 - x1, z2 - z1);
    const geo = new THREE.BoxGeometry(6, 6, length);
    const map = stone.clone();
    map.repeat.set(length / 8, 1);
    map.needsUpdate = true;
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, roughness: 0.85, color: 0x9aa0a6 }));
    mesh.position.set((x1 + x2) / 2, 0.6, (z1 + z2) / 2);
    mesh.rotation.y = Math.atan2(x2 - x1, z2 - z1);
    mesh.castShadow = shadows;
    mesh.receiveShadow = shadows;
    scene.add(mesh);
    for (let t = 0; t <= length; t += 4) {
      const k = t / length;
      colliders.push({ x: x1 + (x2 - x1) * k, z: z1 + (z2 - z1) * k, r: 3.6, wall: true });
    }
  };
  wall(-80, SHORE_Z, -80, 255);
  wall(-80, 255, -14, 255);
  wall(80, SHORE_Z, 80, 255);
  wall(80, 255, 14, 255);
  // The quay along the shore.
  const quay = new THREE.Mesh(new THREE.BoxGeometry(160, 3, 10), wallMaterial);
  quay.position.set(0, 0.6, SHORE_Z + 3);
  quay.receiveShadow = shadows;
  scene.add(quay);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(6, 0.6, 22), new THREE.MeshStandardMaterial({ map: woodTexture(kit, '#4a3826'), roughness: 0.9 }));
  deck.position.set(-30, 1.4, SHORE_Z - 9);
  deck.castShadow = shadows;
  scene.add(deck);
  for (let i = 0; i < 4; i += 1) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 5), deck.material);
    post.position.set(-32.5 + (i % 2) * 5, -0.5, SHORE_Z - 18 + Math.floor(i / 2) * 9);
    scene.add(post);
  }
  // Lighthouse at the end of the east arm.
  const lighthouse = new THREE.Group();
  const band = bandTexture(kit);
  band.repeat.set(1, 2);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(2, 2.8, 16, 20), new THREE.MeshStandardMaterial({ map: band, roughness: 0.6 }));
  tower.position.y = 11;
  tower.castShadow = shadows;
  const gallery = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.5, 20), new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#26292c', 4), roughness: 0.5, metalness: 0.5 }));
  gallery.position.y = 19.2;
  const lampRoom = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 2.4, 12), new THREE.MeshStandardMaterial({ color: 0xffe2a8, emissive: 0xffc870, emissiveIntensity: 3 }));
  lampRoom.position.y = 20.6;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(2, 2, 12), new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#7a1e18', 6), roughness: 0.5 }));
  cap.position.y = 22.8;
  lighthouse.add(tower, gallery, lampRoom, cap);
  const beamMaterial = new THREE.MeshBasicMaterial({ map: fadeTexture(kit), color: 0xffe0a0, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.FrontSide });
  const beam = new THREE.Group();
  for (const side of [1, -1]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(4.5, 110, 20, 1, true).translate(0, -60, 0).rotateZ((side * Math.PI) / 2), beamMaterial);
    beam.add(cone);
  }
  beam.position.y = 20.6;
  lighthouse.add(beam);
  const lighthouseLight = new THREE.PointLight(0xffd090, 60, 70, 1.5);
  lighthouseLight.position.y = 21;
  lighthouse.add(lighthouseLight);
  lighthouse.position.set(14, 0, 255);
  scene.add(lighthouse);
  colliders.push({ x: 14, z: 255, r: 4, wall: true });
  // Houses with lit windows on the shore.
  const roofMaterial = new THREE.MeshStandardMaterial({ map: slateTexture(kit), color: 0xb0a8a4, roughness: 0.55, metalness: 0.1 });
  const plaster = weatheredTexture(kit, '#c8c2b6', 12);
  for (let i = 0; i < 16; i += 1) {
    const w = 7 + rand() * 6;
    const h = 5 + rand() * 6;
    const d = 6 + rand() * 4;
    const windows = windowTexture(kit, 100 + i);
    const house = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ map: plaster, color: rand() < 0.5 ? 0x8d877b : 0x6b7680, roughness: 0.9, emissive: 0xffffff, emissiveMap: windows, emissiveIntensity: 1.6 }));
    const x = -140 + i * 18 + (rand() - 0.5) * 4;
    const z = SHORE_Z + 16 + rand() * 30 + Math.abs(x) * 0.12;
    house.position.set(x, 3.5 + h / 2 + Math.abs(x) * 0.02, z);
    house.rotation.y = (rand() - 0.5) * 0.3;
    house.castShadow = shadows;
    scene.add(house);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.75, 4, 4).rotateY(Math.PI / 4), roofMaterial);
    roof.position.set(x, house.position.y + h / 2 + 2, z);
    roof.rotation.y = house.rotation.y;
    roof.scale.set(w / Math.max(w, d), 1, d / Math.max(w, d));
    roof.castShadow = shadows;
    scene.add(roof);
  }

  // ---- buoys -------------------------------------------------------------
  const glow = glowTexture(kit);
  const bands = bandTexture(kit);
  const cageMaterial = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#33363a', 8), roughness: 0.5, metalness: 0.6 });
  const floatMaterial = new THREE.MeshStandardMaterial({ map: bands, roughness: 0.55 });
  const buoys: Buoy[] = BUOY_SPOTS.map((spot) => {
    const group = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.1, 3.4, 18), floatMaterial);
    body.position.y = 0.6;
    body.castShadow = shadows;
    const skirt = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.25, 8, 20).rotateX(Math.PI / 2), cageMaterial);
    skirt.position.y = -0.6;
    group.add(body, skirt);
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.6), cageMaterial);
      leg.position.set(Math.cos(a) * 0.9, 4, Math.sin(a) * 0.9);
      leg.rotation.z = Math.cos(a) * -0.18;
      leg.rotation.x = Math.sin(a) * 0.18;
      group.add(leg);
    }
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.08, 6, 16).rotateX(Math.PI / 2), cageMaterial);
    crown.position.y = 5.8;
    group.add(crown);
    const lamp = new THREE.MeshStandardMaterial({ color: 0x332820, emissive: 0xff4422, emissiveIntensity: 0.4, roughness: 0.3 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 10), lamp);
    bulb.position.y = 5.3;
    group.add(bulb);
    const light = new THREE.PointLight(0xffc46a, 0, 80, 1.4);
    light.position.y = 5.6;
    group.add(light);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffb860, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.position.y = 5.3;
    halo.scale.setScalar(9);
    group.add(halo);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 2.4, 90, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    shaft.position.y = 50;
    group.add(shaft);
    group.position.set(spot.x, 0, spot.z);
    scene.add(group);
    colliders.push({ x: spot.x, z: spot.z, r: 2.2, wall: false });
    return { name: spot.name, x: spot.x, z: spot.z, lit: false, glow: 0, group, lamp, light, halo, shaft };
  });

  // ---- rain --------------------------------------------------------------
  const drops = kit.quality === 'low' ? 1200 : kit.quality === 'medium' ? 2600 : 4000;
  const rainPositions = new Float32Array(drops * 6);
  const rainSeed = new Float32Array(drops * 3);
  for (let i = 0; i < drops; i += 1) {
    rainSeed[i * 3] = Math.random() * 70 - 35;
    rainSeed[i * 3 + 1] = Math.random() * 40;
    rainSeed[i * 3 + 2] = Math.random() * 70 - 35;
  }
  const rainGeometry = new THREE.BufferGeometry();
  rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3).setUsage(THREE.DynamicDrawUsage));
  const rainMaterial = new THREE.LineBasicMaterial({ color: 0x9aaabb, transparent: true, opacity: 0.32, depthWrite: false });
  const rain = new THREE.LineSegments(rainGeometry, rainMaterial);
  rain.frustumCulled = false;
  scene.add(rain);

  const reset = () => {
    for (const b of buoys) {
      b.lit = false;
      b.glow = 0;
    }
  };

  const update = (dt: number, time: number, sea: SeaState, focus: THREE.Vector3, camera: THREE.Camera, wind: THREE.Vector2, rainAmount: number, flash: number) => {
    moon.position.set(focus.x - 40, 80, focus.z - 60);
    moon.target.position.copy(focus);
    lightning.target.position.copy(focus);
    lightning.intensity = flash * 7;
    beam.rotation.y = time * 0.9;
    beamMaterial.opacity = 0.05 + flash * 0.02;

    for (const foam of foams) {
      const h = seaHeight(foam.position.x, foam.position.z, sea);
      foam.position.y = h + 0.25;
      const m = foam.material;
      if (m instanceof THREE.MeshBasicMaterial) m.opacity = 0.3 + Math.sin(time * 1.7) * 0.06;
    }
    foamMaterial.opacity = 0.25 + Math.max(0, Math.sin(time * 1.3)) * 0.2;

    for (const b of buoys) {
      const h = seaHeight(b.x, b.z, sea);
      const tx = seaHeight(b.x + 2, b.z, sea) - h;
      const tz = seaHeight(b.x, b.z + 2, sea) - h;
      b.group.position.y = h - 0.4;
      b.group.rotation.z = -tx * 0.35 + Math.sin(time * 1.3 + b.x) * 0.05;
      b.group.rotation.x = tz * 0.35;
      if (b.lit) b.glow = Math.min(1, b.glow + dt * 0.8);
      const flicker = 0.92 + Math.sin(time * 11 + b.z) * 0.04 + Math.sin(time * 23) * 0.04;
      if (b.glow > 0) {
        b.lamp.emissive.setHex(0xffc46a);
        b.lamp.emissiveIntensity = 0.4 + b.glow * 6 * flicker;
        b.light.intensity = b.glow * 140 * flicker;
        const m = b.halo.material;
        m.opacity = b.glow * 0.9;
        b.halo.scale.setScalar(8 + b.glow * 6 + Math.sin(time * 3) * 0.5);
        const s = b.shaft.material;
        if (s instanceof THREE.MeshBasicMaterial) s.opacity = b.glow * 0.07;
      } else {
        // A dead lamp: a faint red ember that pulses, so it can just be seen.
        b.lamp.emissive.setHex(0xff3311);
        b.lamp.emissiveIntensity = 0.25 + Math.max(0, Math.sin(time * 2.2 + b.x)) * 0.9;
        b.light.intensity = 0;
        b.halo.material.opacity = 0;
        const s = b.shaft.material;
        if (s instanceof THREE.MeshBasicMaterial) s.opacity = 0;
      }
    }

    // Rain falls in a box around the camera and slants with the wind.
    const fall = 26;
    const sx = wind.x * 9;
    const sz = wind.y * 9;
    const cx = camera.position.x;
    const cy = camera.position.y;
    const cz = camera.position.z;
    const shown = Math.floor(drops * Math.min(1, Math.max(0.15, rainAmount)));
    for (let i = 0; i < drops; i += 1) {
      const o = i * 6;
      if (i >= shown) { rainPositions[o + 1] = -500; rainPositions[o + 4] = -500; continue; }
      const y = ((rainSeed[i * 3 + 1] - time * fall) % 40 + 40) % 40;
      const x = ((rainSeed[i * 3] + time * sx - cx) % 70 + 105) % 70 - 35 + cx;
      const z = ((rainSeed[i * 3 + 2] + time * sz - cz) % 70 + 105) % 70 - 35 + cz;
      const yy = cy - 14 + y;
      rainPositions[o] = x; rainPositions[o + 1] = yy; rainPositions[o + 2] = z;
      rainPositions[o + 3] = x - sx * 0.035; rainPositions[o + 4] = yy + fall * 0.035; rainPositions[o + 5] = z - sz * 0.035;
    }
    (rainGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    rainMaterial.opacity = 0.18 + rainAmount * 0.2 + flash * 0.3;
  };

  return { colliders, buoys, moon, lightning, lantern, reset, update };
}
