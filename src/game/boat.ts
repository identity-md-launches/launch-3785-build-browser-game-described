// The boat: a small clinker sailing dinghy with one tanned sail, a lantern on
// the stern and a sailor in oilskins who steers, trims and bails.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { sailTexture, weatheredTexture, woodTexture } from './textures';

export interface BoatPose {
  time: number;
  /** Boom angle off the centreline, radians, 0 to about 1.5. It swings to whichever side the wind pushes it. */
  boom: number;
  /** 0 slack to 1 full and drawing. */
  fill: number;
  /** 0 to 1: how hard the sail is flogging. */
  luff: number;
  reefed: boolean;
  /** 0 to 1: water in the bilge. */
  water: number;
  bailing: boolean;
  /** -1 to 1. */
  rudder: number;
  /** Direction the wind blows towards, relative to the bow, radians. */
  windRelative: number;
  hurt: number;
}

export interface Boat {
  /** Carries the position and heading. */
  group: THREE.Group;
  /** Carries the pitch, roll and heave. */
  tilt: THREE.Group;
  /** The lamp on the stern, in the boat's own space. */
  lantern: THREE.Object3D;
  /** Where the bucket is thrown from, in the boat's own space. */
  bucket: THREE.Object3D;
  update(dt: number, pose: BoatPose): void;
}

const STERN = -2.4;
const BOW = 2.9;

function halfWidth(t: number): number { return 1.3 * Math.pow(Math.max(0, Math.sin(Math.PI * (0.27 + 0.73 * t))), 0.75); }
function depthAt(t: number): number { return 0.7 * Math.pow(Math.max(0.05, Math.sin(Math.PI * (0.2 + 0.8 * t))), 0.5); }
function sheerAt(t: number): number { return 0.55 + 0.45 * t * t * t; }

function hullGeometry(): THREE.BufferGeometry {
  const sections = 22;
  const around = 14;
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  for (let i = 0; i <= sections; i += 1) {
    const t = i / sections;
    const z = STERN + (BOW - STERN) * t;
    const w = halfWidth(t);
    const d = depthAt(t);
    const top = sheerAt(t);
    for (let j = 0; j <= around; j += 1) {
      const phi = -Math.PI / 2 + (Math.PI * j) / around;
      positions.push(w * Math.sin(phi), top - (top + d) * Math.pow(Math.cos(phi), 0.8), z);
      uvs.push(t * 3, j / around);
    }
  }
  const row = around + 1;
  for (let i = 0; i < sections; i += 1) {
    for (let j = 0; j < around; j += 1) {
      const a = i * row + j;
      index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1);
    }
  }
  // Transom: a fan at the stern.
  const centre = positions.length / 3;
  positions.push(0, sheerAt(0) - 0.3, STERN);
  uvs.push(0, 0.5);
  for (let j = 0; j < around; j += 1) index.push(centre, j + 1, j);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

export function buildBoat(kit: Kit): Boat {
  const shadows = kit.quality !== 'low';
  const group = new THREE.Group();
  const tilt = new THREE.Group();
  group.add(tilt);

  const hull = new THREE.Mesh(hullGeometry(), new THREE.MeshStandardMaterial({ map: woodTexture(kit, '#24463d'), roughness: 0.6, side: THREE.DoubleSide }));
  hull.castShadow = shadows;
  hull.receiveShadow = shadows;
  tilt.add(hull);
  // Gunwale rail.
  const railPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= 24; i += 1) {
    const t = i / 24;
    railPoints.push(new THREE.Vector3(-halfWidth(t), sheerAt(t), STERN + (BOW - STERN) * t));
  }
  for (let i = 24; i >= 0; i -= 1) {
    const t = i / 24;
    railPoints.push(new THREE.Vector3(halfWidth(t), sheerAt(t), STERN + (BOW - STERN) * t));
  }
  const railMaterial = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#c9b48a', 21), roughness: 0.5 });
  const rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPoints, true), 80, 0.06, 5, true), railMaterial);
  tilt.add(rail);
  const plank = new THREE.MeshStandardMaterial({ map: woodTexture(kit, '#8a6a44'), roughness: 0.8 });
  for (const z of [0.9, -0.5]) {
    const t = (z - STERN) / (BOW - STERN);
    const thwart = new THREE.Mesh(new THREE.BoxGeometry(halfWidth(t) * 2 - 0.1, 0.08, 0.4), plank);
    thwart.position.set(0, 0.2, z);
    thwart.castShadow = shadows;
    tilt.add(thwart);
  }

  // Bilge water: rises with what the boat has shipped.
  const bilgeMaterial = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#2f6070', 22, false), roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 });
  const bilge = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2), bilgeMaterial);
  tilt.add(bilge);

  // Mast, boom and sail.
  const spar = new THREE.MeshStandardMaterial({ map: woodTexture(kit, '#b08a58'), roughness: 0.6 });
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 6.6, 8), spar);
  mast.position.set(0, 3.0, 1.1);
  mast.castShadow = shadows;
  tilt.add(mast);
  const boomPivot = new THREE.Group();
  boomPivot.position.set(0, 1.05, 1.1);
  tilt.add(boomPivot);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.4, 6).rotateX(Math.PI / 2), spar);
  boom.position.z = -1.7;
  boom.castShadow = shadows;
  boomPivot.add(boom);
  const columns = 8;
  const rows = 10;
  const sailPositions = new Float32Array((columns + 1) * (rows + 1) * 3);
  const sailUv: number[] = [];
  const sailIndex: number[] = [];
  for (let r = 0; r <= rows; r += 1) for (let c = 0; c <= columns; c += 1) sailUv.push(c / columns, r / rows);
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < columns; c += 1) {
      const a = r * (columns + 1) + c;
      sailIndex.push(a, a + 1, a + columns + 1, a + 1, a + columns + 2, a + columns + 1);
    }
  }
  const sailGeometry = new THREE.BufferGeometry();
  sailGeometry.setAttribute('position', new THREE.BufferAttribute(sailPositions, 3).setUsage(THREE.DynamicDrawUsage));
  sailGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(sailUv, 2));
  sailGeometry.setIndex(sailIndex);
  const sail = new THREE.Mesh(sailGeometry, new THREE.MeshStandardMaterial({ map: sailTexture(kit), roughness: 0.85, side: THREE.DoubleSide }));
  sail.castShadow = shadows;
  sail.frustumCulled = false;
  boomPivot.add(sail);
  // Pennant at the masthead: points the way the wind blows.
  const pennantPivot = new THREE.Group();
  pennantPivot.position.set(0, 6.3, 1.1);
  const pennant = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.12, 0), new THREE.Vector3(0, -0.12, 0), new THREE.Vector3(0, 0, 0.9)]), new THREE.MeshBasicMaterial({ map: weatheredTexture(kit, '#ff5533', 23, false), side: THREE.DoubleSide }));
  pennantPivot.add(pennant);
  tilt.add(pennantPivot);

  // Tiller and rudder.
  const tillerPivot = new THREE.Group();
  tillerPivot.position.set(0, 0.62, STERN + 0.05);
  const tiller = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 1.3), spar);
  tiller.position.z = 0.6;
  tillerPivot.add(tiller);
  const rudder = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.3, 0.5), spar);
  rudder.position.set(0, -0.6, -0.2);
  tillerPivot.add(rudder);
  tilt.add(tillerPivot);

  // The sailor.
  const oilskin = new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#e0b020', 24), roughness: 0.45 });
  const sailor = new THREE.Group();
  sailor.position.set(0.25, 0.25, -1.3);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.55, 4, 10), oilskin);
  body.position.y = 0.55;
  body.castShadow = shadows;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#d9a27c', 25, false), roughness: 0.7 }));
  head.position.y = 1.15;
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.25, 12), oilskin);
  hat.position.y = 1.32;
  sailor.add(body, head, hat);
  const arm = new THREE.Group();
  arm.position.set(-0.3, 0.85, 0);
  const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.5, 3, 6), oilskin);
  sleeve.position.y = -0.3;
  arm.add(sleeve);
  const bucketMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.22, 10), new THREE.MeshStandardMaterial({ map: weatheredTexture(kit, '#8b8f93', 26), metalness: 0.6, roughness: 0.4 }));
  bucketMesh.position.y = -0.62;
  arm.add(bucketMesh);
  sailor.add(arm);
  tilt.add(sailor);
  const bucket = new THREE.Object3D();
  bucketMesh.add(bucket);

  // Stern lantern.
  const lanternPost = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9), spar);
  lanternPost.position.set(-0.6, 1.0, STERN + 0.3);
  tilt.add(lanternPost);
  const lanternBox = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.2), new THREE.MeshStandardMaterial({ color: 0xffd28a, emissive: 0xffaa44, emissiveIntensity: 3 }));
  lanternBox.position.set(-0.6, 1.55, STERN + 0.3);
  tilt.add(lanternBox);
  const lantern = new THREE.Object3D();
  lantern.position.set(-0.6, 1.9, STERN + 0.6);
  tilt.add(lantern);

  const v = new THREE.Vector3();
  let bailPhase = 0;
  let boomShown = 0.4;
  const update = (dt: number, pose: BoatPose) => {
    // The boom swings to the side the wind pushes it, and only as far as the sheet lets it.
    const side = Math.sin(pose.windRelative) >= 0 ? -1 : 1;
    boomShown += (pose.boom * side - boomShown) * Math.min(1, dt * 4);
    boomPivot.rotation.y = boomShown + Math.sin(pose.time * 18) * pose.luff * 0.05;
    const height = pose.reefed ? 3.6 : 5.3;
    const belly = (pose.fill * 0.75 + 0.05) * (boomShown >= 0 ? -1 : 1);
    let k = 0;
    for (let r = 0; r <= rows; r += 1) {
      const vR = r / rows;
      for (let c = 0; c <= columns; c += 1) {
        const u = c / columns;
        // Triangle: luff along the mast (u=0), foot along the boom (v=0), head at the top.
        const width = 1 - vR;
        const z = -u * 3.3 * width;
        const y = vR * height + 0.05;
        const shape = Math.sin(Math.PI * Math.min(1, u)) * Math.sin(Math.PI * Math.min(0.98, vR * 0.9 + 0.05)) * width;
        const flog = Math.sin(pose.time * 26 + u * 9 + vR * 4) * pose.luff * 0.32 * u * width;
        v.set(belly * shape + flog, y, z);
        sailPositions[k] = v.x; sailPositions[k + 1] = v.y; sailPositions[k + 2] = v.z;
        k += 3;
      }
    }
    (sailGeometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    sailGeometry.computeVertexNormals();
    pennantPivot.rotation.y = pose.windRelative + Math.sin(pose.time * 14) * 0.15;
    tillerPivot.rotation.y = -pose.rudder * 0.5;

    // Bilge water: a sloshing pool that climbs towards the rail.
    const level = -0.35 + pose.water * 0.82;
    bilge.position.set(Math.sin(pose.time * 2.1) * 0.05, level, 0.2);
    bilge.scale.set(0.55 + pose.water * 0.6, 1, 1.3 + pose.water * 1.2);
    bilge.rotation.z = Math.sin(pose.time * 2.6) * 0.05 * (0.3 + pose.water);
    bilge.visible = pose.water > 0.02;

    // The sailor bails with a quick scoop and throw, or sits and steers.
    if (pose.bailing) bailPhase += dt * 7; else bailPhase *= Math.max(0, 1 - dt * 6);
    arm.rotation.x = pose.bailing ? -0.6 + Math.sin(bailPhase) * 1.3 : -0.25 + pose.rudder * 0.2;
    arm.rotation.z = pose.bailing ? 0.5 + Math.cos(bailPhase) * 0.4 : 0.1;
    body.rotation.x = pose.bailing ? 0.35 + Math.sin(bailPhase) * 0.15 : 0.05;
    sailor.rotation.y = pose.bailing ? -1.1 : 0;
    oilskin.emissive.setRGB(pose.hurt * 0.5, pose.hurt * 0.1, 0);
  };

  update(0, { time: 0, boom: 0.4, fill: 0.5, luff: 0, reefed: false, water: 0, bailing: false, rudder: 0, windRelative: 1, hurt: 0 });
  return { group, tilt, lantern, bucket, update };
}
