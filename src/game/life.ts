// What lives in the bay besides the boat: gulls that wheel over the harbour
// and ride the gale behind the boat, the fishing boats moored in the basin
// that snub at their lines, the forks of lightning out over the sea, and the
// soft shadow the boat throws on the water.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BASIN, SHORE_Z } from './bay';
import { seaHeight, type SeaState } from './ocean';
import { glowTexture, sailTexture, weatheredTexture, wingTexture, woodTexture } from './textures';

interface Gull {
  group: THREE.Group;
  left: THREE.Object3D;
  right: THREE.Object3D;
  /** Circling the harbour (true) or riding the wind behind the boat. */
  harbour: boolean;
  cx: number;
  cz: number;
  radius: number;
  height: number;
  speed: number;
  phase: number;
  flap: number;
  /** Seconds left of a glide. */
  glide: number;
}

interface Moored {
  group: THREE.Group;
  x: number;
  z: number;
  heading: number;
  seed: number;
}

export interface Bolt {
  mesh: THREE.Mesh;
  life: number;
  power: number;
}

export interface Life {
  /** Lightning somewhere out over the sea, `near` 0 far to 1 close. */
  strike(near: number, fromX: number, fromZ: number): void;
  update(dt: number, time: number, sea: SeaState, boatX: number, boatZ: number, boatHeading: number, windX: number, windZ: number, flash: number): void;
  /** How close the nearest gull is to the boat, metres. */
  gullDistance(x: number, z: number): number;
}

function wingGeometry(side: number): THREE.BufferGeometry {
  // A swept wing: root at the body, tip out to the side and back.
  const g = new THREE.BufferGeometry();
  const s = side;
  const verts = [0, 0, 0.18, s * 1.1, 0.02, -0.1, s * 0.05, 0, -0.18, s * 1.1, 0.02, -0.1, s * 1.75, 0.04, -0.42, s * 0.05, 0, -0.18];
  const uvs = [0, 0, 0.62, 0.2, 0, 1, 0.62, 0.2, 1, 0.9, 0, 1];
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.computeVertexNormals();
  return g;
}

export function buildLife(kit: Kit, scene: THREE.Scene, reducedMotion: boolean): Life {
  const shadows = kit.quality !== 'low';

  // ---- gulls --------------------------------------------------------------
  const wingMaterial = new THREE.MeshStandardMaterial({ map: wingTexture(kit), roughness: 0.8, side: THREE.DoubleSide });
  const bodyMaterial = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#e4e6e8', 41, false), roughness: 0.7 });
  const beakMaterial = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#e0a020', 42, false), roughness: 0.5 });
  const bodyGeometry = new THREE.SphereGeometry(0.22, 10, 6).scale(1, 0.85, 2.4);
  const beakGeometry = new THREE.ConeGeometry(0.05, 0.22, 6).rotateX(Math.PI / 2);
  const tailGeometry = new THREE.ConeGeometry(0.14, 0.4, 4).rotateX(-Math.PI / 2).scale(1, 0.25, 1);
  const leftWing = wingGeometry(1);
  const rightWing = wingGeometry(-1);
  const gulls: Gull[] = [];
  const count = kit.quality === 'low' ? 7 : kit.quality === 'medium' ? 11 : 15;
  for (let i = 0; i < count; i += 1) {
    const group = new THREE.Group();
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    const beak = new THREE.Mesh(beakGeometry, beakMaterial);
    beak.position.set(0, 0.04, 0.62);
    const tail = new THREE.Mesh(tailGeometry, bodyMaterial);
    tail.position.set(0, 0, -0.62);
    const left = new THREE.Mesh(leftWing, wingMaterial);
    const right = new THREE.Mesh(rightWing, wingMaterial);
    left.position.set(0.1, 0.06, 0.05);
    right.position.set(-0.1, 0.06, 0.05);
    body.castShadow = shadows;
    left.castShadow = shadows;
    right.castShadow = shadows;
    group.add(body, beak, tail, left, right);
    group.scale.setScalar(1.6);
    scene.add(group);
    const harbour = i < count - 4;
    gulls.push({
      group, left, right, harbour,
      cx: harbour ? (i % 3 - 1) * 45 + (Math.random() - 0.5) * 20 : 0,
      cz: harbour ? SHORE_Z - 30 + (Math.random() - 0.5) * 30 : 0,
      radius: harbour ? 14 + Math.random() * 24 : 10 + Math.random() * 10,
      height: harbour ? 12 + Math.random() * 18 : 9 + Math.random() * 7,
      speed: (0.25 + Math.random() * 0.25) * (Math.random() < 0.5 ? 1 : -1),
      phase: Math.random() * Math.PI * 2,
      flap: Math.random() * 10,
      glide: Math.random() * 3,
    });
  }

  // ---- fishing boats moored in the basin -----------------------------------------
  const moored: Moored[] = [];
  const hullColours = ['#3b5f7a', '#7a2f26', '#2f5a3d', '#6b5a2a'];
  const deck = new THREE.MeshStandardMaterial({ map: woodTexture(kit, '#6a5034'), roughness: 0.85 });
  const cabin = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#d9d3c4', 43), roughness: 0.7, emissive: 0x000000 });
  const furled = new THREE.MeshStandardMaterial({ map: sailTexture(kit), color: 0x9a7a5a, roughness: 0.9 });
  const spots = [
    { x: -BASIN.halfWidth + 10, z: SHORE_Z - 8, heading: 0.1 },
    { x: -BASIN.halfWidth + 24, z: SHORE_Z - 10, heading: -0.15 },
    { x: BASIN.halfWidth - 12, z: SHORE_Z - 9, heading: 0.2 },
    { x: BASIN.halfWidth - 28, z: SHORE_Z - 7, heading: -0.05 },
  ];
  spots.forEach((spot, i) => {
    const group = new THREE.Group();
    const hullMaterial = new THREE.MeshStandardMaterial({ map: woodTexture(kit, hullColours[i]), roughness: 0.65 });
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.1, 7.5, 12, 1, false).rotateX(Math.PI / 2).scale(1, 0.6, 1), hullMaterial);
    hull.position.y = 0.2;
    const bow = new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.2, 12).rotateX(Math.PI / 2).scale(1, 0.6, 1), hullMaterial);
    bow.position.set(0, 0.2, 4.85);
    const planking = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.15, 7), deck);
    planking.position.y = 1.15;
    const house = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, 2), cabin);
    house.position.set(0, 1.9, -1.4);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 6, 6), deck);
    mast.position.set(0, 4, 1.2);
    const sail = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 3.2, 8).rotateX(Math.PI / 2), furled);
    sail.position.set(0, 2.1, -0.3);
    for (const m of [hull, bow, house, mast]) { m.castShadow = shadows; m.receiveShadow = shadows; }
    group.add(hull, bow, planking, house, mast, sail);
    group.position.set(spot.x, 0, spot.z);
    group.rotation.y = spot.heading;
    scene.add(group);
    moored.push({ group, x: spot.x, z: spot.z, heading: spot.heading, seed: i * 1.7 });
  });

  // ---- lightning -----------------------------------------------------------------
  const boltMaterial = new THREE.MeshBasicMaterial({ color: 0xe8eeff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
  const glowMaterial = new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0x9fb6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const bolts: Bolt[] = [];
  const boltGlow = new THREE.Sprite(glowMaterial);
  boltGlow.scale.set(260, 160, 1);
  scene.add(boltGlow);
  /** A jagged ribbon from the cloud base down to the sea, with a branch or two. */
  const boltGeometry = (x: number, z: number, height: number, width: number): THREE.BufferGeometry => {
    const positions: number[] = [];
    const strand = (sx: number, sy: number, sz: number, ex: number, ey: number, ez: number, steps: number, w: number, branch: boolean) => {
      let px = sx;
      let py = sy;
      let pz = sz;
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        const jitter = (1 - t * 0.3) * height * 0.06;
        const nx = sx + (ex - sx) * t + (i === steps ? 0 : (Math.random() - 0.5) * jitter);
        const ny = sy + (ey - sy) * t;
        const nz = sz + (ez - sz) * t + (i === steps ? 0 : (Math.random() - 0.5) * jitter);
        const ww = w * (1 - t * 0.5);
        // Two triangles, a flat ribbon; crossed with a second one so it reads from any side.
        positions.push(px - ww, py, pz, nx - ww, ny, nz, nx + ww, ny, nz, px - ww, py, pz, nx + ww, ny, nz, px + ww, py, pz);
        positions.push(px, py, pz - ww, nx, ny, nz - ww, nx, ny, nz + ww, px, py, pz - ww, nx, ny, nz + ww, px, py, pz + ww);
        if (branch && i > 2 && i < steps - 2 && Math.random() < 0.25) {
          const len = height * (0.15 + Math.random() * 0.2);
          strand(nx, ny, nz, nx + (Math.random() - 0.5) * len, ny - len, nz + (Math.random() - 0.5) * len, 5, w * 0.45, false);
        }
        px = nx; py = ny; pz = nz;
      }
    };
    strand(x + (Math.random() - 0.5) * 40, height, z + (Math.random() - 0.5) * 40, x, 0, z, 16, width, true);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return g;
  };
  for (let i = 0; i < 3; i += 1) {
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), boltMaterial.clone());
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
    bolts.push({ mesh, life: 0, power: 0 });
  }
  let nextBolt = 0;

  // ---- the boat's shadow on the water --------------------------------------------
  const blobMaterial = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false });
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), blobMaterial);
  blob.scale.set(4.2, 1, 8.5);
  blob.renderOrder = 1;
  scene.add(blob);

  const strike = (near: number, fromX: number, fromZ: number) => {
    const bolt = bolts[nextBolt];
    nextBolt = (nextBolt + 1) % bolts.length;
    const a = Math.random() * Math.PI * 2;
    const d = 420 - near * 250;
    const x = fromX + Math.sin(a) * d;
    const z = fromZ + Math.cos(a) * d;
    bolt.mesh.geometry.dispose();
    bolt.mesh.geometry = boltGeometry(x, z, 220 + Math.random() * 60, 1.4 + near * 1.6);
    bolt.mesh.visible = true;
    bolt.life = reducedMotion ? 0.5 : 0.45 + Math.random() * 0.2;
    bolt.power = reducedMotion ? 0.35 : 1;
    boltGlow.position.set(x, 70, z);
    glowMaterial.opacity = bolt.power * 0.5;
  };

  const update = (dt: number, time: number, sea: SeaState, boatX: number, boatZ: number, boatHeading: number, windX: number, windZ: number, flash: number) => {
    // Gulls: the harbour flock circles and banks; the rest hang in the gale astern of the boat.
    for (const g of gulls) {
      g.phase += g.speed * dt * (g.harbour ? 1 : 1.6);
      let x: number;
      let z: number;
      let y: number;
      if (g.harbour) {
        x = g.cx + Math.cos(g.phase) * g.radius;
        z = g.cz + Math.sin(g.phase) * g.radius * 0.7;
        y = g.height + Math.sin(g.phase * 2 + g.flap) * 2;
      } else {
        // Ride the wind astern and to leeward, sliding across and back.
        const back = 14 + g.radius;
        x = boatX - Math.sin(boatHeading) * back + Math.cos(g.phase) * g.radius + windX * 6;
        z = boatZ - Math.cos(boatHeading) * back + Math.sin(g.phase * 0.7) * g.radius + windZ * 6;
        y = g.height + Math.sin(g.phase * 1.3) * 1.5;
      }
      const p = g.group.position;
      const vx = x - p.x;
      const vz = z - p.z;
      const k = g.harbour ? 1 : Math.min(1, dt * 1.5);
      p.set(p.x + vx * k, y, p.z + vz * k);
      if (Math.abs(vx) + Math.abs(vz) > 0.0001) {
        const yaw = Math.atan2(vx, vz);
        let turn = yaw - g.group.rotation.y;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        g.group.rotation.y += turn * Math.min(1, dt * 4);
        g.group.rotation.z = THREE.MathUtils.clamp(-turn * 2, -0.6, 0.6) + Math.sin(time * 3 + g.flap) * 0.08;
      }
      // Flap in bursts, then glide.
      g.glide -= dt;
      if (g.glide < -1.4) g.glide = 1 + Math.random() * 3;
      const flapping = g.glide < 0;
      g.flap += dt * (flapping ? 11 : 0);
      const beat = flapping ? Math.sin(g.flap) * 0.7 : 0.12 + Math.sin(time * 2 + g.phase) * 0.06;
      g.left.rotation.z = beat;
      g.right.rotation.z = -beat;
    }

    // Moored boats snub at their lines.
    for (const m of moored) {
      const h = seaHeight(m.x, m.z, sea) * 0.35;
      m.group.position.y = h - 0.3;
      m.group.rotation.set(Math.sin(time * 0.9 + m.seed) * 0.05, m.heading + Math.sin(time * 0.3 + m.seed) * 0.08, Math.sin(time * 1.2 + m.seed * 2) * 0.07);
    }

    // Lightning: a hard white fork that flickers once or twice and fades.
    for (const bolt of bolts) {
      if (!bolt.mesh.visible) continue;
      bolt.life -= dt;
      if (bolt.life <= 0) { bolt.mesh.visible = false; continue; }
      const m = bolt.mesh.material;
      const flicker = reducedMotion ? 1 : (Math.sin(bolt.life * 60) > -0.3 ? 1 : 0.35);
      if (m instanceof THREE.MeshBasicMaterial) m.opacity = Math.min(1, bolt.life * 3) * bolt.power * flicker;
    }
    glowMaterial.opacity = Math.max(0, glowMaterial.opacity - dt * 1.2);

    // The shadow under the hull, on the sea's surface.
    blob.position.set(boatX + 0.6, seaHeight(boatX, boatZ, sea) + 0.08, boatZ + 0.6);
    blob.rotation.y = boatHeading;
    blobMaterial.opacity = 0.5 - flash * 0.2;
  };

  const gullDistance = (x: number, z: number): number => {
    let best = Infinity;
    for (const g of gulls) best = Math.min(best, Math.hypot(g.group.position.x - x, g.group.position.z - z));
    return best;
  };

  return { strike, update, gullDistance };
}
