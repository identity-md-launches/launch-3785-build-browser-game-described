// STORM: sail a small boat across a storm-wracked bay, relight its three dead
// buoys and get back into harbour before the tide turns.
//
// This file is the rules of a run: sailing, water aboard, the sea's big waves,
// gusts, the tide and the win and the loss. The sea and the sky are in
// ocean.ts, the bay in bay.ts, the boat in boat.ts, waterspouts in spouts.ts,
// salvage crates in salvage.ts, sound in audio.ts and the HUD drawing in
// overlay.ts.
//
// The run: a coached opening (steer, trim, the first gust, the first big sea),
// a storm that builds with the clock and with each buoy lit, a peak once all
// three burn, and the run home through it. Three things besides the sailing
// itself feed each other: water aboard (rain, seas and the leak, bailed out
// by hand), the hull (holed by rocks, plugged with a limited stock of
// patches, restocked from salvage crates that spouts drag in and swallow),
// and the big seas (met bow-on, or surfed from astern for a burst of speed).
//
// A new game has no items: items.json is an empty list and nothing here asks
// kit.owns. There is no resume() and no preview.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { BASIN, BAY_RADIUS, buildBay, SHORE_Z, START } from './bay';
import { buildBoat } from './boat';
import { buildLife } from './life';
import { buildSea, FOG_COLOR, seaHeight } from './ocean';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { PICKUP_RANGE, Salvage } from './salvage';
import { Spouts } from './spouts';

/** Top speed in a full breeze, units (metres) a second. */
const MAX_SPEED = 13;
const LIGHT_RANGE = 12;
const LIGHT_SECONDS = 1.5;
const BAIL_RATE = 0.12;
const TO_KNOTS = 1.94;
const PATCH_SECONDS = 1.6;
const MAX_PATCHES = 5;
const SURF_SECONDS = 4.5;
/** The leak, units of water a second, at which the hull meter reads empty. */
const HULL_SCALE = 0.012;

const wrap = (a: number): number => {
  let x = a;
  while (x > Math.PI) x -= Math.PI * 2;
  while (x < -Math.PI) x += Math.PI * 2;
  return x;
};
const clamp = (x: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, x));
const smooth = (a: number, b: number, x: number): number => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const COMPASS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
/** The compass word for a direction in the world (north is -z). */
const compassOf = (x: number, z: number): string => {
  const bearing = Math.atan2(x, -z);
  return COMPASS[((Math.round(bearing / (Math.PI / 4)) % 8) + 8) % 8];
};
const clock = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

type Difficulty = 'squall' | 'breeze' | 'tempest';

interface Tuning {
  tide: number;
  storm: number;
  rogueGap: number;
  spouts: number;
  leak: number;
  scoreScale: number;
  /** Patches aboard at the start. */
  patches: number;
  /** Salvage crates adrift in the bay. */
  crates: number;
  /** How forgiving the moment to surf is. */
  surfWindow: number;
  /** Where the best score is kept. */
  slot: string;
}

const TUNING: Record<Difficulty, Tuning> = {
  squall: { tide: 390, storm: 0, rogueGap: 27, spouts: 0, leak: 1, scoreScale: 1, patches: 3, crates: 7, surfWindow: 1, slot: 'best' },
  breeze: { tide: 450, storm: -0.08, rogueGap: 26, spouts: -1, leak: 0.85, scoreScale: 0.7, patches: 4, crates: 8, surfWindow: 1.35, slot: 'bestBreeze' },
  tempest: { tide: 330, storm: 0.18, rogueGap: 21, spouts: 1, leak: 1.25, scoreScale: 1.4, patches: 2, crates: 5, surfWindow: 0.8, slot: 'bestTempest' },
};

type Word = 'steer' | 'trim' | 'bail' | 'reef' | 'patch' | 'surf' | 'light';
/** What to press, in the words of the device the player is using. */
const CONTROLS: Record<'keyboard' | 'touch' | 'gamepad', Record<Word, string>> = {
  keyboard: { steer: 'A and D', trim: 'W and S', bail: 'F', reef: 'G', patch: 'Space', surf: 'Shift', light: 'E' },
  touch: { steer: 'the stick', trim: 'the stick up and down', bail: 'Bail', reef: 'Reef', patch: 'Patch', surf: 'Surf', light: 'Light' },
  gamepad: { steer: 'the left stick', trim: 'the stick up and down', bail: 'the right trigger', reef: 'the left trigger', patch: 'A', surf: 'B', light: 'X' },
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = FOG_COLOR.clone();
  scene.fog = new THREE.FogExp2(FOG_COLOR.getHex(), 0.0056);
  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.3, 2000);
  kit.renderer.toneMappingExposure = 1.15;

  const sea = buildSea(kit.quality);
  scene.add(sea.sky, sea.mesh);
  const bay = buildBay(kit, scene);
  const boat = buildBoat(kit);
  scene.add(boat.group);
  const spouts = new Spouts(scene);
  const salvage = new Salvage(kit, scene);
  const particles = new Particles(kit.quality === 'low' ? 900 : 2400);
  scene.add(particles.points);
  const sound = createSound(kit);
  const life = buildLife(kit, scene, kit.reducedMotion);
  // Timers for the sounds of the bay itself: bell buoys, the foghorn, gulls and the boat's timbers.
  const bellIn = [1.5, 2.6, 3.4];
  let hornIn = 8;
  let gullIn = 4;
  let creakIn = 3;

  // ---- run state -------------------------------------------------------------
  let tuning = TUNING.squall;
  const pos = new THREE.Vector2(START.x, START.z);
  const drift = new THREE.Vector2();
  const pull = new THREE.Vector2();
  const wind = new THREE.Vector2(0, 1);
  let heading = START.heading;
  let speed = 0;
  let rudder = 0;
  let sheet = 0.55;
  let reefed = false;
  let water = 0;
  let leak = 0;
  let time = 0;
  let score = 0;
  let progress = 0;
  let over = false;
  let started = false;
  let windAngle = 0.2;
  let windNow = 0.8;
  let gust = 0;
  let gustIn = 12;
  let gustHold = 0;
  let heel = 0;
  let luff = 0;
  let best = 0.6;
  let irons = false;
  let lastSide = 1;
  let rogueIn = 24;
  let rogueActive = false;
  let rogueDirX = 0;
  let rogueDirZ = 1;
  let rogueFront = 0;
  let rogueAmp = 0;
  let rogueHitDone = false;
  let rogueAge = 0;
  let boltIn = 5;
  let flash = 0;
  let flashTarget = 0;
  let hurt = 0;
  let shake = 0;
  let bumpCool = 0;
  let channel = 0;
  let channelFor = -1;
  let promptFor = -1;
  let heelWarned = 0;
  let spoutWarned = 0;
  let homeFrom = 1;
  let rocksHit = 0;
  let seasMet = 0;
  let bailed = 0;
  let distance = 0;
  let pitch = 0;
  let roll = 0;
  let heave = 0;
  let pressure = 0;
  let tideWarned = 0;
  let dawn = 0;
  // Patches, surfing and salvage.
  let patches = 0;
  let patchT = 0;
  let patching = false;
  let patched = 0;
  let surfT = 0;
  let surfArmed = false;
  let surfReady = false;
  let surfs = 0;
  let broaches = 0;
  let salvaged = 0;
  let fovKick = 0;
  let denyCool = 0;
  let surfDeny = 0;
  // The storm's peak, once all three buoys burn.
  let peak = false;
  // The coached opening and the first-time lessons.
  let quiet = 0;
  let lesson = 0;
  let drawnFor = 0;
  let taughtBail = false;
  let taughtPatch = false;
  let taughtCrate = false;
  let taughtGust = false;
  let firstSea = true;
  let device: 'keyboard' | 'touch' | 'gamepad' = 'keyboard';

  // Camera.
  const focus = new THREE.Vector3(pos.x, 1.5, pos.y);
  const scratch = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  let camHeading = heading;
  let camYaw = 0;
  let camPitch = 0.3;
  let lookRest = 0;

  const litCount = (): number => bay.buoys.filter((b) => b.lit).length;
  const allLit = (): boolean => litCount() === bay.buoys.length;
  const forwardX = (): number => Math.sin(heading);
  const forwardZ = (): number => Math.cos(heading);
  const keyFor = (w: Word): string => CONTROLS[device][w];
  /** A notice the player must see now. */
  const say = (text: string, seconds = 3) => {
    kit.hud.say(text, seconds);
    quiet = seconds;
  };
  /** A lesson: only when nothing else is being said. */
  const coach = (text: string, seconds = 4.5): boolean => {
    if (quiet > 0) return false;
    say(text, seconds);
    return true;
  };
  const rocks = bay.colliders.filter((c) => !c.wall);
  /** A place for a salvage crate: in the lee of a rock, out of the boat's way. */
  const placeCrate = (out: THREE.Vector2): boolean => {
    for (let attempt = 0; attempt < 40; attempt += 1) {
      const rock = rocks[Math.floor(Math.random() * rocks.length)];
      const a = Math.random() * Math.PI * 2;
      const d = rock.r + 6 + Math.random() * 9;
      const x = rock.x + Math.sin(a) * d;
      const z = rock.z + Math.cos(a) * d;
      if (Math.hypot(x, z) > BAY_RADIUS - 30 || z > SHORE_Z - 75) continue;
      if (Math.hypot(x - pos.x, z - pos.y) < 50) continue;
      let clear = true;
      for (const c of bay.colliders) if (Math.hypot(x - c.x, z - c.z) < c.r + 3) clear = false;
      if (!clear) continue;
      out.set(x, z);
      return true;
    }
    return false;
  };

  // ---- the sea and the sky that move whether or not a run is on ---------------
  const updateWeather = (dt: number) => {
    sea.state.time += dt;
    // The wind backs and veers, slowly, and gusts.
    windAngle = 0.2 + Math.sin(sea.state.time * 0.019) * 0.75 + Math.sin(sea.state.time * 0.047 + 1.3) * 0.3;
    wind.set(Math.sin(windAngle), Math.cos(windAngle));
    sea.state.heading = windAngle;
    sea.state.storm = 0.72 + pressure * 0.75 + tuning.storm;
    const base = 0.72 + pressure * 0.45 + tuning.storm * 0.5;
    if (gustHold > 0) {
      gustHold -= dt;
      gust = Math.min(1, gust + dt * 1.4);
    } else {
      gust = Math.max(0, gust - dt * 0.5);
    }
    windNow = base + gust * 0.5;
    // Lightning.
    boltIn -= dt;
    if (boltIn <= 0) {
      boltIn = 5 + Math.random() * 10 - pressure * 3;
      const near = Math.random();
      flashTarget = (0.5 + near * 0.6) * (kit.reducedMotion ? 0.2 : 1);
      life.strike(near, focus.x, focus.z);
      sound.play('thunder', near);
      if (near > 0.7) sound.play('strike', near);
    }
    flash = Math.max(0, flash - dt * 4);
    if (flashTarget > 0) {
      flash = Math.max(flash, flashTarget * (0.6 + Math.random() * 0.4));
      flashTarget = Math.max(0, flashTarget - dt * 3.5);
    }
    // The big sea on its way across the bay.
    if (rogueActive) {
      rogueAge += dt;
      rogueFront += (22 + pressure * 6) * dt;
      const grow = Math.min(1, rogueAge / 2);
      sea.state.rogue.height = rogueAmp * grow;
      if (rogueFront - (pos.x * rogueDirX + pos.y * rogueDirZ) > 220) { rogueActive = false; sea.state.rogue.height = 0; }
    } else {
      sea.state.rogue.height = Math.max(0, sea.state.rogue.height - dt);
    }
    sea.state.rogue.dirX = rogueDirX;
    sea.state.rogue.dirZ = rogueDirZ;
    sea.state.rogue.front = rogueFront;
    dawn = started ? smooth(0.6, 1.1, time / tuning.tide) : 0;
  };

  /** Pitch, roll and heave from the real surface under the hull. */
  const settleBoat = (dt: number) => {
    const fx = forwardX();
    const fz = forwardZ();
    const hb = seaHeight(pos.x + fx * 2.6, pos.y + fz * 2.6, sea.state);
    const hs = seaHeight(pos.x - fx * 2.2, pos.y - fz * 2.2, sea.state);
    // Port is the boat's +x, which in the world is (cos h, -sin h).
    const hp = seaHeight(pos.x + fz * 1.3, pos.y - fx * 1.3, sea.state);
    const hst = seaHeight(pos.x - fz * 1.3, pos.y + fx * 1.3, sea.state);
    const lee = Math.sin(wrap(windAngle - heading)) >= 0 ? 1 : -1;
    const k = Math.min(1, dt * 8);
    pitch += (Math.atan2(hs - hb, 4.8) - pitch) * k;
    roll += (Math.atan2(hp - hst, 2.6) * 0.8 - lee * Math.min(1.3, heel) * 0.32 - roll) * k;
    heave += ((hb + hs + hp + hst) / 4 - 0.15 - water * 0.35 - heave) * Math.min(1, dt * 10);
    boat.group.position.set(pos.x, 0, pos.y);
    boat.group.rotation.y = heading;
    boat.tilt.position.y = heave;
    boat.tilt.rotation.set(pitch, 0, roll);
  };

  const placeCamera = (dt: number, snap: boolean) => {
    scratch.set(pos.x, heave + 1.6, pos.y);
    if (snap) { focus.copy(scratch); camHeading = heading; } else focus.lerp(scratch, 1 - Math.exp(-dt * 6));
    camHeading += wrap(heading - camHeading) * (snap ? 1 : Math.min(1, dt * 1.6));
    const yaw = camHeading + Math.PI + camYaw;
    const dist = 15;
    const flat = Math.cos(camPitch) * dist;
    camera.position.set(focus.x + Math.sin(yaw) * flat, focus.y + Math.sin(camPitch) * dist + 1.5, focus.z + Math.cos(yaw) * flat);
    const floor = seaHeight(camera.position.x, camera.position.z, sea.state) + 1.4;
    if (camera.position.y < floor) camera.position.y = floor;
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 6);
    }
    camera.lookAt(focus.x + Math.sin(camHeading) * 5, focus.y + 1.2, focus.z + Math.cos(camHeading) * 5);
  };

  const ambientParticles = (dt: number) => {
    // Spray off the bow, the wake, and spray round the foot of each spout.
    const fx = forwardX();
    const fz = forwardZ();
    if (speed > 3 && Math.random() < dt * speed * 3) {
      const side = Math.random() < 0.5 ? 1 : -1;
      particles.emit({
        x: pos.x + fx * 2.4 + fz * side * 0.7, y: heave + 0.4, z: pos.y + fz * 2.4 - fx * side * 0.7,
        vx: fz * side * 2 + fx * speed * 0.3, vy: 2 + Math.random() * 2 + Math.max(0, -pitch) * 6, vz: -fx * side * 2 + fz * speed * 0.3,
        life: 0.8, size: 0.35, r: 0.5, g: 0.55, b: 0.6, lift: -9, drag: 0.6,
      });
    }
    if (speed > 1.5 && Math.random() < dt * 14) {
      particles.emit({ x: pos.x - fx * 2.4 + (Math.random() - 0.5), y: heave + 0.05, z: pos.y - fz * 2.4 + (Math.random() - 0.5), vx: 0, vy: 0.1, vz: 0, life: 2.4, size: 0.5, r: 0.28, g: 0.32, b: 0.36 });
    }
    for (const s of spouts.list) {
      if (Math.hypot(s.x - camera.position.x, s.z - camera.position.z) > 220) continue;
      for (let i = 0; i < 2; i += 1) {
        if (Math.random() > dt * 40 * s.grown) continue;
        const a = Math.random() * Math.PI * 2;
        const r = 2 + Math.random() * 6;
        particles.emit({ x: s.x + Math.cos(a) * r, y: 0.5, z: s.z + Math.sin(a) * r, vx: -Math.sin(a) * 9, vy: 4 + Math.random() * 6, vz: Math.cos(a) * 9, life: 1.6, size: 1.4, r: 0.4, g: 0.44, b: 0.48, lift: 2, drag: 0.4 });
      }
    }
  };

  /** The bay's own voices, placed by distance: bell buoys rocking, the foghorn, gulls and the hull working. */
  const bayVoices = (dt: number) => {
    for (let i = 0; i < bay.buoys.length; i += 1) {
      bellIn[i] -= dt;
      if (bellIn[i] > 0) continue;
      bellIn[i] = 2 + Math.random() * 2.8 - pressure;
      const b = bay.buoys[i];
      const d = Math.hypot(b.x - pos.x, b.z - pos.y);
      if (d < 220) sound.play('bell', Math.pow(1 - d / 220, 2) * (b.lit ? 1 : 0.6));
    }
    hornIn -= dt;
    if (hornIn <= 0) {
      hornIn = 30;
      const d = Math.hypot(14 - pos.x, 255 - pos.y);
      sound.play('horn', clamp(1 - d / 600, 0.3, 1));
    }
    gullIn -= dt;
    if (gullIn <= 0) {
      gullIn = 5 + Math.random() * 9;
      const d = life.gullDistance(pos.x, pos.y);
      if (d < 70) sound.play('gull', 0.4 + 0.6 * (1 - d / 70));
    }
    creakIn -= dt;
    if (creakIn <= 0) {
      creakIn = 2.5 + Math.random() * 4 - Math.min(1.5, heel);
      if (started && !over) sound.play('creak', 0.5 + Math.min(1, heel) * 0.8);
    }
  };

  const animate = (dt: number) => {
    updateWeather(dt);
    settleBoat(dt);
    const wr = wrap(windAngle - heading);
    boat.update(dt, { time: sea.state.time, boom: Math.min(sheet, Math.PI - Math.abs(wr) + 0.1), fill: irons ? 0.05 : clamp(1 - luff, 0.1, 1) * Math.min(1, windNow), luff, reefed, water, bailing: !over && started && (bailing || patching), rudder, windRelative: wr, hurt });
    boat.group.updateMatrixWorld(true);
    boat.lantern.getWorldPosition(scratch);
    bay.lantern.position.copy(scratch);
    spouts.update(dt, sea.state.time, wind.x, wind.y, pos.x, pos.y, pressure > 0.55 ? (pressure - 0.55) * 1.6 : 0, flash);
    salvage.update(dt, sea.state.time, sea.state, wind.x, wind.y, spouts.list, bay.colliders, placeCrate);
    for (const l of salvage.lost) {
      if (Math.hypot(l.x - pos.x, l.z - pos.y) < 220) particles.burst(l.x, 1, l.z, 40, 7, 1.2, 0.8, 1.2, 0.9, 0.6, 3);
    }
    life.update(dt, sea.state.time, sea.state, pos.x, pos.y, heading, wind.x, wind.y, flash);
    bayVoices(dt);
    sea.update(camera.position.x, camera.position.z, flash, wind.x, wind.y, dawn);
    bay.update(dt, sea.state.time, sea.state, focus, camera, wind, 0.45 + pressure * 0.55, flash);
    ambientParticles(dt);
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
  };

  let bailing = false;

  const finish = (won: boolean, title: string, reason: string) => {
    over = true;
    sound.play(won ? 'win' : 'lose');
    const lit = litCount();
    const results = [
      { label: 'Buoys lit', value: `${lit} of 3` },
      { label: 'Time at sea', value: `${clock(time)} (${clock(Math.max(0, tuning.tide - time))} tide left)` },
      { label: 'Seas met / surfed', value: `${seasMet} / ${surfs}` },
      { label: 'Rocks struck', value: `${rocksHit} (${patched} patched)` },
      { label: 'Crates salvaged', value: String(salvaged) },
      { label: 'Water bailed', value: `${Math.round(bailed * 100)} buckets` },
    ];
    kit.store.set(tuning.slot, Math.max(Math.floor(score), Number(kit.store.get(tuning.slot)) || 0));
    kit.end({ won, title, reason, results });
  };

  const lightBuoy = (index: number) => {
    const b = bay.buoys[index];
    b.lit = true;
    const lit = litCount();
    score += Math.round(500 * tuning.scoreScale);
    sound.play('light');
    particles.burst(b.x, heave + 5.5, b.z, 90, 9, 1.6, 0.5, 2.6, 1.6, 0.6, 1.5);
    if (!kit.reducedMotion) flashTarget = Math.max(flashTarget, 0.25);
    if (lit === bay.buoys.length) {
      homeFrom = Math.max(40, Math.hypot(pos.x - BASIN.x, pos.y - BASIN.z));
      // The peak: the storm at its worst between the boat and the harbour.
      peak = true;
      rogueIn = Math.min(rogueIn, 9);
      gustIn = Math.min(gustIn, 6);
      boltIn = 0.6;
      sound.play('peak');
      say('All three burn, and the storm peaks. Run for the harbour before the tide turns.', 6);
    } else {
      say(`${b.name} is burning. ${bay.buoys.length - lit} to go, and the storm is building.`, 5);
    }
    // Every buoy lit wakes another spout somewhere out in the bay.
    spawnSpout();
  };

  const spawnSpout = () => {
    for (let attempt = 0; attempt < 30; attempt += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * (BAY_RADIUS - 70);
      const x = Math.sin(a) * r;
      const z = Math.cos(a) * r;
      if (z > 150) continue;
      if (Math.hypot(x - pos.x, z - pos.y) < 130) continue;
      spouts.spawn(x, z);
      return;
    }
  };

  const hitSomething = (impact: number, nx: number, nz: number, words: string) => {
    if (bumpCool > 0) return;
    bumpCool = 0.8;
    const k = clamp(impact / 8, 0.2, 1.4);
    water = Math.min(1, water + 0.03 + k * 0.07);
    leak += (0.0015 + k * 0.003) * tuning.leak;
    if (surfT > 0) { surfT = 0; }
    speed *= 0.25;
    drift.set(nx * (3 + impact * 0.4), nz * (3 + impact * 0.4));
    hurt = 1;
    rocksHit += 1;
    if (!kit.reducedMotion) shake = Math.max(shake, 0.5 * k + 0.2);
    sound.play('crunch', k);
    particles.burst(pos.x - nx * 2, heave + 0.6, pos.y - nz * 2, 30, 6, 1, 0.5, 0.6, 0.55, 0.5);
    say(words, 3);
  };

  /** Caught wrong on a sea: slewed sideways and swept. */
  const broach = (size: number, words: string) => {
    broaches += 1;
    surfT = 0;
    surfArmed = false;
    water = Math.min(1, water + 0.12 * size);
    heading = wrap(heading + (Math.random() < 0.5 ? 1 : -1) * 0.7);
    speed *= 0.3;
    hurt = Math.max(hurt, 0.8);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.7);
    sound.play('broach');
    particles.burst(pos.x, heave + 1, pos.y, 80, 9, 1.2, 0.7, 0.6, 0.66, 0.72, -4);
    say(words, 3.5);
  };

  /** Caught the sea right: ride its face. */
  const startSurf = (late: boolean) => {
    surfT = SURF_SECONDS;
    surfArmed = false;
    surfs += 1;
    score += Math.round(150 * tuning.scoreScale);
    speed = Math.max(speed, MAX_SPEED * 1.1);
    drift.x += rogueDirX * 4;
    drift.y += rogueDirZ * 4;
    sound.play('surf', 1);
    const fx = forwardX();
    const fz = forwardZ();
    for (const side of [1, -1]) particles.burst(pos.x + fz * side * 1.5, heave + 0.8, pos.y - fx * side * 1.5, 45, 7, 1.1, 0.6, 0.75, 0.82, 0.9, -6);
    say(late ? 'Late, but you caught it: surfing! Steer clear of the rocks.' : 'Surfing! She flies down the face. Steer clear of the rocks.', 3);
  };

  // ---- drawing, with a soft glow on lamps and lightning --------------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.55, 0.6, 0.92));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      const level: Difficulty = options.difficulty === 'tempest' ? 'tempest' : options.difficulty === 'breeze' ? 'breeze' : 'squall';
      tuning = TUNING[level];
      pos.set(START.x, START.z);
      drift.set(0, 0);
      // Set off on a reach, the wind on the beam and the bow towards the open bay.
      heading = wrap(windAngle + (Math.cos(windAngle + Math.PI / 2) < 0 ? Math.PI / 2 : -Math.PI / 2));
      speed = 4; rudder = 0; sheet = 0.7; reefed = false; water = 0; leak = 0;
      time = 0; score = 0; progress = 0; over = false; started = true;
      gust = 0; gustIn = 14; gustHold = 0; heel = 0; luff = 0;
      rogueIn = level === 'tempest' ? 18 : 22; rogueActive = false; rogueAmp = 0; rogueHitDone = true; sea.state.rogue.height = 0;
      boltIn = 3; flash = 0; flashTarget = 0; hurt = 0; shake = 0; bumpCool = 0;
      channel = 0; channelFor = -1; promptFor = -1; heelWarned = 0; spoutWarned = 0; tideWarned = 0;
      rocksHit = 0; seasMet = 0; bailed = 0; distance = 0; pressure = 0; homeFrom = 1;
      camYaw = 0; camPitch = 0.3; lookRest = 0;
      patches = tuning.patches; patchT = 0; patching = false; patched = 0;
      surfT = 0; surfArmed = false; surfReady = false; surfs = 0; broaches = 0; salvaged = 0; fovKick = 0; denyCool = 0; surfDeny = 0;
      peak = false; quiet = 0; lesson = 0; drawnFor = 0;
      taughtBail = false; taughtPatch = false; taughtCrate = false; taughtGust = false; firstSea = true;
      bay.reset();
      spouts.clear();
      for (let i = 0; i < 1 + tuning.spouts; i += 1) spawnSpout();
      salvage.reset(tuning.crates, placeCrate);
      particles.clear();
      placeCamera(0, true);
      const bestScore = Number(kit.store.get(tuning.slot)) || 0;
      say(`Three buoys are dark. Sail out, relight them, and come home.${bestScore > 0 ? ` Best so far: ${bestScore}.` : ''}`, 5);
    },
    update(dt: number, input: InputState) {
      time += dt;
      hurt = Math.max(0, hurt - dt * 2);
      bumpCool = Math.max(0, bumpCool - dt);
      quiet = Math.max(0, quiet - dt);
      denyCool = Math.max(0, denyCool - dt);
      surfDeny = Math.max(0, surfDeny - dt);
      device = input.device;
      const lit = litCount();
      pressure = clamp((time / tuning.tide) * 0.75 + lit * 0.1, 0, 1);
      if (peak) pressure = Math.max(pressure, 0.92);
      const tideLeft = tuning.tide - time;

      // ---- patching the hull: both hands on the mallet, none on the helm ----
      const wantPatch = input.held('jump');
      if (input.pressed('jump') && denyCool <= 0) {
        if (patches <= 0) { denyCool = 2; sound.play('deny'); say('No patches left. Sail through a salvage crate for another.', 3); }
        else if (leak < 0.0004) { denyCool = 2; sound.play('deny'); say('The hull is sound. Save your patches for a holing.', 2.5); }
      }
      patching = wantPatch && patches > 0 && leak >= 0.0004;
      if (patching) {
        patchT += dt;
        if (Math.random() < dt * 8) {
          boat.bucket.getWorldPosition(scratch);
          particles.burst(scratch.x, scratch.y + 0.2, scratch.z, 6, 3, 0.4, 0.25, 2.2, 1.3, 0.5, -6);
        }
        if (patchT >= PATCH_SECONDS) {
          patchT = 0;
          patches -= 1;
          patched += 1;
          leak = leak * 0.2 < 0.0004 ? 0 : leak * 0.2;
          score += Math.round(40 * tuning.scoreScale);
          hurt = 0;
          sound.play('patch');
          particles.burst(pos.x, heave + 0.9, pos.y, 50, 4, 0.9, 0.45, 2.4, 1.5, 0.6, 1);
          say(leak > 0 ? `Patched, mostly: still weeping a little. ${patches} patch${patches === 1 ? '' : 'es'} left.` : `Plugged tight. ${patches} patch${patches === 1 ? '' : 'es'} left.`, 3);
        }
      } else {
        patchT = Math.max(0, patchT - dt * 2);
      }

      // ---- the helm and the sheet ----
      bailing = !patching && input.held('primary') && water > 0.005;
      const hands = patching ? 0 : bailing ? 0.45 : 1;
      rudder += (clamp(input.move.x, -1, 1) - rudder) * Math.min(1, dt * 8);
      sheet = clamp(sheet - input.move.y * 0.95 * hands * dt, 0.08, 1.5);
      if (input.pressed('secondary')) {
        reefed = !reefed;
        sound.play('reef');
        kit.hud.say(reefed ? 'Reefed: less sail, slower, but she stays on her feet in a gust.' : 'Reef shaken out: full sail.', 3);
      }

      // ---- the wind on the sail ----
      const wr = wrap(windAngle - heading);
      const off = Math.PI - Math.abs(wr); // 0 head to wind, pi dead downwind
      irons = off < 0.68;
      best = clamp(off * 0.5, 0.14, 1.45);
      const err = sheet - best;
      const eff = Math.exp(-(err / 0.33) * (err / 0.33));
      const point = irons ? 0 : smooth(0.68, 1.05, off) * (1 - 0.22 * smooth(2.4, Math.PI, off));
      luff = irons ? 1 : clamp((err - 0.18) / 0.5, 0, 1);
      const reef = reefed ? 0.62 : 1;
      const drive = windNow * eff * point * reef;
      heel = windNow * (1.15 - (off / Math.PI) * 0.85) * (0.55 + Math.max(0, -err) * 1.8) * (reefed ? 0.5 : 1) * (irons ? 0.2 : 0.4 + eff * 0.6);
      const side = Math.sin(wr) >= 0 ? 1 : -1;
      if (side !== lastSide && speed > 1) sound.play('tack');
      lastSide = side;
      let target = drive * MAX_SPEED * (1 - water * 0.5);
      if (surfT > 0) {
        surfT -= dt;
        target = Math.max(target, MAX_SPEED * 1.55 * (0.5 + 0.5 * Math.min(1, surfT)));
        heel *= 0.6;
        fovKick = Math.min(1, fovKick + dt * 4);
        // Spray off both bows while she rides the face.
        if (Math.random() < dt * 40) {
          const side = Math.random() < 0.5 ? 1 : -1;
          particles.emit({ x: pos.x + forwardX() * 2.2 + forwardZ() * side, y: heave + 0.5, z: pos.y + forwardZ() * 2.2 - forwardX() * side, vx: forwardZ() * side * 5, vy: 3 + Math.random() * 3, vz: -forwardX() * side * 5, life: 0.9, size: 0.5, r: 0.7, g: 0.78, b: 0.86, lift: -9, drag: 0.5 });
        }
        // Slewed beam-on or the sail stalls: she broaches off the face.
        const meetNow = -(forwardX() * rogueDirX + forwardZ() * rogueDirZ);
        if (surfT > 0.6 && (irons || meetNow > -0.1)) broach(0.8, 'Broached off the face of the sea! Keep the sea right astern while you surf.');
      } else {
        fovKick = Math.max(0, fovKick - dt * 1.5);
      }
      speed += (target - speed) * Math.min(1, dt * (surfT > 0 ? 2 : target > speed ? 0.45 : 0.7));
      if (irons) speed = Math.max(-1, speed - dt * 1.2);

      // ---- steering, and a boat with no way on falls off beam to the wind ----
      const turn = rudder * (0.4 + 0.7 * clamp(speed / 7, 0, 1)) * hands;
      heading = wrap(heading - turn * dt);
      if (Math.abs(speed) < 2.5) heading = wrap(heading + Math.sin(2 * (wr - Math.PI / 2 * side)) * -0.18 * dt);

      // ---- gusts ----
      gustIn -= dt;
      if (gustIn <= 0) {
        gustIn = 16 + Math.random() * 10 - pressure * 7;
        gustHold = 2.5 + Math.random() * 2;
        sound.play('gust');
        if (!taughtGust) { taughtGust = true; say(`A gust! Ease the sheet with ${keyFor('trim')}, or reef with ${keyFor('reef')}, so she stays on her feet.`, 4.5); }
        else if (!reefed && heel > 0.65) say('Gust coming. Ease the sheet or reef.', 2.5);
      }
      heelWarned = Math.max(0, heelWarned - dt);
      if (heel > 1) {
        water = Math.min(1, water + (heel - 1) * 0.16 * dt);
        if (Math.random() < dt * 20) {
          const lee = Math.sin(wr) >= 0 ? 1 : -1;
          particles.emit({ x: pos.x + Math.cos(heading) * lee * 1.3, y: heave + 0.3, z: pos.y - Math.sin(heading) * lee * 1.3, vx: 0, vy: 2, vz: 0, life: 0.6, size: 0.4, r: 0.5, g: 0.6, b: 0.65, lift: -6 });
        }
        if (heelWarned <= 0) { heelWarned = 6; say('She is laid over and shipping water. Ease out or reef.', 3); }
      }

      // ---- waterspouts and the push of the wind ----
      const core = spouts.pull(pos.x, pos.y, pull);
      drift.x += (pull.x + wind.x * windNow * 0.6) * dt;
      drift.y += (pull.y + wind.y * windNow * 0.6) * dt;
      drift.multiplyScalar(Math.exp(-dt * 0.9));
      if (core > 0) {
        water = Math.min(1, water + core * 0.11 * dt);
        heading = wrap(heading + core * 2.4 * dt);
        leak += core * 0.0015 * dt * tuning.leak;
        hurt = Math.max(hurt, core * 0.8);
        if (!kit.reducedMotion) shake = Math.max(shake, core * 0.4);
      }
      spoutWarned = Math.max(0, spoutWarned - dt);
      const spoutDistance = spouts.nearest(pos.x, pos.y);
      if (spoutDistance < 60 && spoutWarned <= 0) { spoutWarned = 12; say('Waterspout close by. It drags you in: sail across its pull.', 3.5); }

      // ---- move and collide ----
      const before = pos.clone();
      pos.x += (forwardX() * speed + drift.x) * dt;
      pos.y += (forwardZ() * speed + drift.y) * dt;
      for (const c of bay.colliders) {
        const dx = pos.x - c.x;
        const dz = pos.y - c.z;
        const reach = c.r + 1.7;
        const d2 = dx * dx + dz * dz;
        if (d2 >= reach * reach) continue;
        const d = Math.sqrt(d2) || 0.001;
        const nx = dx / d;
        const nz = dz / d;
        pos.x = c.x + nx * reach;
        pos.y = c.z + nz * reach;
        const into = -((forwardX() * speed + drift.x) * nx + (forwardZ() * speed + drift.y) * nz);
        if (into > 1.2) hitSomething(into, nx, nz, c.wall ? 'You struck the harbour wall.' : 'Rocks! The hull is holed and taking water.');
      }
      const fromCentre = Math.hypot(pos.x, pos.y);
      if (fromCentre > BAY_RADIUS - 6 && pos.y < SHORE_Z - 60) {
        const nx = -pos.x / fromCentre;
        const nz = -pos.y / fromCentre;
        pos.x = -nx * (BAY_RADIUS - 6);
        pos.y = -nz * (BAY_RADIUS - 6);
        hitSomething(Math.max(2, speed), nx, nz, 'The cliffs! Keep off the shore.');
      }
      if (pos.y > SHORE_Z - 3) {
        pos.y = SHORE_Z - 3;
        hitSomething(Math.max(2, speed), 0, -1, 'Aground on the shore.');
      }
      distance += Math.hypot(pos.x - before.x, pos.y - before.y);

      // ---- big seas ----
      rogueIn -= dt;
      if (rogueIn <= 0 && !rogueActive) {
        rogueIn = (tuning.rogueGap - pressure * 9 + Math.random() * 5) * (peak ? 0.75 : 1);
        const a = windAngle + (Math.random() - 0.5) * 1.6;
        rogueDirX = Math.sin(a);
        rogueDirZ = Math.cos(a);
        rogueFront = pos.x * rogueDirX + pos.y * rogueDirZ - 150;
        rogueAmp = 2.4 + pressure * 1.8 + tuning.storm * 2;
        rogueActive = true;
        rogueAge = 0;
        rogueHitDone = false;
        sound.play('warn');
        const from = compassOf(-rogueDirX, -rogueDirZ);
        if (firstSea) say(`A big sea from the ${from}! Turn your bow into it, or put it right astern and press ${keyFor('surf')} as it lifts you.`, 6);
        else say(`A big sea is coming from the ${from}. Bow into it, or surf it.`, 4);
        firstSea = false;
      }
      // ---- surfing: the sea astern, the sail drawing, and the timing right ----
      const seaRel = rogueFront - (pos.x * rogueDirX + pos.y * rogueDirZ);
      const meetSea = -(forwardX() * rogueDirX + forwardZ() * rogueDirZ);
      const astern = meetSea < -0.55;
      const drawing = !irons && luff < 0.45;
      const seaSize = rogueAmp / 3;
      // The moment: from about a second and a half before the sea arrives to just after it.
      const early = -36 * tuning.surfWindow;
      const late = 10 * tuning.surfWindow;
      surfReady = rogueActive && surfT <= 0 && seaRel > early && seaRel < late && astern && drawing;
      if (input.pressed('dash') && surfT <= 0) {
        if (rogueActive && seaRel > early && seaRel < late) {
          if (!astern) broach(seaSize, 'Broached! Surf only with the sea dead astern.');
          else if (!drawing) broach(seaSize * 0.6, 'The sail was not drawing and the sea swept past. Trim first, then surf.');
          else if (!rogueHitDone) surfArmed = true;
          else startSurf(true);
        } else if (surfDeny <= 0) {
          surfDeny = 2.5;
          sound.play('deny');
          say(rogueActive ? 'Too soon. Wait until the sea is right under your stern.' : 'Surf needs a big sea under the stern. Wait for one to come.', 3);
        }
      }
      if (rogueActive && !rogueHitDone && rogueFront >= pos.x * rogueDirX + pos.y * rogueDirZ - 2) {
        rogueHitDone = true;
        seasMet += 1;
        const meet = meetSea;
        const size = seaSize;
        let shipped = 0.3;
        let words = 'Caught beam-on! She is half full, and a plank has sprung.';
        if ((surfArmed || input.held('dash')) && astern && drawing) { shipped = 0; words = ''; }
        else if (meet > 0.72) { shipped = 0.05; words = 'Took it on the bow. Well met.'; score += Math.round(60 * tuning.scoreScale); }
        else if (meet < -0.72) { shipped = 0.13; words = `It broke over the stern. Press ${keyFor('surf')} as it lifts you to ride it instead.`; }
        if (shipped >= 0.3) leak += 0.001 * tuning.leak;
        water = Math.min(1, water + shipped * size);
        drift.x += rogueDirX * 6 * size;
        drift.y += rogueDirZ * 6 * size;
        speed *= meet > 0.72 ? 0.6 : 0.8;
        if (!kit.reducedMotion) shake = Math.max(shake, 0.25 + shipped * 1.6);
        sound.play('crash', 0.5 + shipped * 1.6);
        particles.burst(pos.x, heave + 1, pos.y, 70, 8, 1.2, 0.7, 0.6, 0.66, 0.72, -4);
        if (shipped === 0) startSurf(false);
        else say(words, words.length > 40 ? 4 : 3);
      }
      surfArmed = surfArmed && rogueActive && !rogueHitDone;

      // ---- water aboard ----
      const rain = (0.0036 + pressure * 0.0024) * tuning.leak;
      water = clamp(water + (rain + leak) * dt, 0, 1);
      if (bailing) {
        const out = Math.min(water, BAIL_RATE * dt);
        if (Math.random() < dt * 2) hurt = Math.max(0, hurt - 0.1);
        water -= out;
        bailed += out;
        if (Math.random() < dt * 3) {
          boat.bucket.getWorldPosition(scratch);
          particles.burst(scratch.x, scratch.y + 0.3, scratch.z, 8, 2.5, 0.7, 0.25, 0.5, 0.6, 0.7, -8);
        }
      }

      // ---- the buoys ----
      let near = -1;
      let nearest = LIGHT_RANGE;
      for (let i = 0; i < bay.buoys.length; i += 1) {
        const b = bay.buoys[i];
        const d = Math.hypot(b.x - pos.x, b.z - pos.y);
        if (!b.lit && d < nearest) { nearest = d; near = i; }
      }
      if (near !== channelFor) { channelFor = near; channel = 0; }
      if (near >= 0 && near !== promptFor) say(`Hold ${keyFor('light')} to relight ${bay.buoys[near].name}.`, 3);
      promptFor = near;
      if (near >= 0 && input.held('use')) {
        channel += dt;
        if (Math.random() < dt * 30) {
          const b = bay.buoys[near];
          const t = Math.random();
          particles.emit({ x: pos.x + (b.x - pos.x) * t, y: heave + 2 + 3.5 * t, z: pos.y + (b.z - pos.y) * t, vx: 0, vy: 0.6, vz: 0, life: 0.5, size: 0.35, r: 2.2, g: 1.4, b: 0.5 });
        }
        if (channel >= LIGHT_SECONDS) { channel = 0; lightBuoy(near); }
      } else {
        channel = Math.max(0, channel - dt * 2);
      }

      // ---- salvage: sail through a crate to take it aboard ----
      const crate = salvage.nearest(pos.x, pos.y, PICKUP_RANGE + Math.max(0, speed) * dt);
      if (crate) {
        salvaged += 1;
        salvage.remove(crate, 45);
        const spare = patches < MAX_PATCHES;
        if (spare) patches += 1;
        score += Math.round((spare ? 100 : 250) * tuning.scoreScale);
        sound.play('salvage');
        particles.burst(crate.x, heave + 1.2, crate.z, 50, 5, 1, 0.5, 0.8, 1.6, 2.2, 1);
        particles.burst(crate.x, heave + 1.2, crate.z, 25, 3, 0.8, 0.4, 2.2, 1.5, 0.6, 2);
        say(spare ? `Salvage aboard: a spare patch. ${patches} in the locker.` : 'Salvage aboard. The patch locker is full, so it is all score.', 3);
      }

      // ---- the coached opening, and lessons the first time each thing happens ----
      if (!irons && Math.abs(sheet - best) < 0.22 && speed > 4) drawnFor += dt; else drawnFor = 0;
      if (lesson === 0 && time > 5.2) { if (coach(`Steer with ${keyFor('steer')}. Trim the sail with ${keyFor('trim')} until the gauge reads Sail drawing.`, 6)) lesson = 1; }
      else if (lesson === 1 && drawnFor > 1.5) { if (coach('She is drawing. Follow the amber markers to the dark buoys.', 4)) lesson = 2; }
      else if (lesson === 1 && time > 28) { if (coach(`Keep the boom on the green wedge: ${keyFor('trim')}. The red zone is too close to the wind.`, 5)) lesson = 2; }
      if (!taughtBail && water > 0.2) { if (coach(`Water aboard. Hold ${keyFor('bail')} to bail. You steer at half rate while you do.`, 4.5)) taughtBail = true; }
      if (!taughtPatch && leak > 0.0012 && patches > 0) { if (coach(`The hull is holed and leaking. Hold ${keyFor('patch')} to plug it. You can't steer while you work.`, 5)) taughtPatch = true; }
      if (!taughtCrate && salvage.nearest(pos.x, pos.y, 70)) { if (coach('A salvage crate, blinking blue. Sail through it for a spare patch, before a spout swallows it.', 5)) taughtCrate = true; }

      // ---- spouts gather as the storm builds ----
      const wanted = 1 + tuning.spouts + litCount() + (pressure > 0.6 ? 1 : 0);
      if (spouts.list.length < wanted && time > 10) spawnSpout();

      // ---- the tide ----
      if (tideLeft < 90 && tideWarned < 1) { tideWarned = 1; sound.play('tide'); say('A minute and a half until the tide turns.', 4); }
      if (tideLeft < 30 && tideWarned < 2) { tideWarned = 2; sound.play('tide'); say('Thirty seconds of tide left!', 4); }

      // ---- score and progress ----
      score += dt * Math.max(0, speed) * 0.4;
      const nowLit = litCount();
      let now = (nowLit / 3) * 0.75;
      if (nowLit === 3) now = 0.75 + 0.24 * clamp(1 - Math.hypot(pos.x - BASIN.x, pos.y - BASIN.z) / homeFrom, 0, 1);
      progress = Math.max(progress, now);

      placeCamera(dt, false);
      const fov = 58 + (kit.reducedMotion ? 0 : fovKick * 9);
      if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
      animate(dt);
      camYaw = wrap(camYaw - input.look.x);
      camPitch = clamp(camPitch - input.look.y, 0.06, 1.0);
      if (Math.abs(input.look.x) + Math.abs(input.look.y) > 0.0001) lookRest = 0; else lookRest += dt;
      if (lookRest > 2.5 && Math.abs(speed) > 2) camYaw *= Math.max(0, 1 - dt * 0.8);

      // ---- the HUD ----
      const hud = kit.hud;
      if (nowLit < 3) hud.objective(`Relight the buoys: ${nowLit} of 3`);
      else hud.objective('Run for the harbour');
      hud.meter('water', 'Water aboard', water);
      hud.meter('hull', 'Hull', clamp(1 - leak / HULL_SCALE, 0, 1));
      hud.meter('tide', 'Tide', clamp(tideLeft / tuning.tide, 0, 1));
      hud.counter('buoys', 'Buoys', `${nowLit} / 3`);
      hud.counter('patches', 'Patches', String(patches));
      hud.counter('storm', 'Storm', peak ? 'Peak' : pressure < 0.3 ? 'Rising' : pressure < 0.55 ? 'Gale' : 'Severe');
      hud.counter('speed', 'Speed', hud.layout().shape === 'wide' ? `${Math.max(0, speed * TO_KNOTS).toFixed(1)} kn` : null);
      hud.counter('score', 'Score', String(Math.floor(score)));
      const markers: Marker[] = [];
      for (const b of bay.buoys) if (!b.lit) markers.push({ x: b.x, y: 8, z: b.z, color: 'rgba(255, 186, 96, 0.95)', label: b.name });
      const crateNear = salvage.nearest(pos.x, pos.y, 110);
      if (crateNear) markers.push({ x: crateNear.x, y: 4, z: crateNear.z, color: 'rgba(150, 215, 255, 0.95)', label: 'Salvage' });
      if (nowLit === 3) markers.push({ x: BASIN.x, y: 6, z: BASIN.z - 10, color: 'rgba(150, 230, 170, 0.95)', urgent: true, label: 'Harbour' });
      const relWindFrom = wrap(-(wr + Math.PI));
      const seaFrom = rogueActive && !rogueHitDone ? wrap(-(wrap(Math.atan2(rogueDirX, rogueDirZ) - heading) + Math.PI)) : null;
      const ring = patching ? { x: pos.x, y: heave + 3.2, z: pos.y, progress: patchT / PATCH_SECONDS }
        : near >= 0 && channel > 0 ? { x: bay.buoys[near].x, y: 7, z: bay.buoys[near].z, progress: channel / LIGHT_SECONDS } : null;
      drawOverlay(hud.canvas, hud.layout(), {
        camera, markers, playerX: pos.x, playerZ: pos.y, health: 1 - water, hurt, channel: ring, reducedMotion: kit.reducedMotion, time: sea.state.time,
        gauge: { windFrom: relWindFrom, wind: windNow, boom: sheet, best, irons, gust: gust > 0.3, reefed, seaFrom, surf: surfReady || surfArmed, surfing: surfT > 0 },
      });

      sound.update(dt, { wind: windNow, rain: 0.45 + pressure * 0.55, speed: clamp(speed / MAX_SPEED, 0, 1), luff: luff * Math.min(1, windNow), spout: clamp(1 - spoutDistance / 90, 0, 1), lit: nowLit, water, bailing, pressure });

      // ---- the end of a run ----
      if (nowLit === 3 && Math.abs(pos.x - BASIN.x) < BASIN.halfWidth && pos.y > BASIN.from) {
        score += Math.round((1000 + Math.max(0, tideLeft) * 4 + (1 - water) * 400) * tuning.scoreScale);
        progress = 1;
        finish(true, 'Safe in harbour', `All three buoys burning and the boat home with ${clock(tideLeft)} of tide to spare.`);
        return;
      }
      if (water >= 1) {
        finish(false, 'Swamped', nowLit === 3 ? 'She filled and went down within sight of the harbour lights.' : `She filled and went down with ${3 - nowLit} buoy${3 - nowLit === 1 ? '' : 's'} still dark.`);
        return;
      }
      if (tideLeft <= 0) {
        finish(false, 'The tide has turned', nowLit === 3 ? 'The ebb ran out of the harbour mouth and would not let you in.' : 'The ebb set in before every buoy was burning.');
      }
    },
    idle(dt: number) {
      if (!started) camYaw += dt * 0.08;
      else if (!over) camYaw += dt * 0.05;
      bailing = false;
      patching = false;
      fovKick = Math.max(0, fovKick - dt * 1.5);
      if (camera.fov !== 58 + fovKick * 9) { camera.fov = 58 + (kit.reducedMotion ? 0 : fovKick * 9); camera.updateProjectionMatrix(); }
      if (!started) {
        // On the title screen the boat waits at the harbour mouth, head to wind.
        heading = wrap(heading + wrap(windAngle + Math.PI - heading) * dt * 0.3);
      } else {
        speed *= Math.max(0, 1 - dt * 0.5);
        pos.x += (forwardX() * speed) * dt * 0.3;
        pos.y += (forwardZ() * speed) * dt * 0.3;
      }
      hurt = Math.max(0, hurt - dt * 2);
      placeCamera(dt, false);
      animate(dt);
      sound.update(dt, { wind: windNow, rain: 0.5, speed: 0, luff: 0.2, spout: 0, lit: litCount(), water, bailing: false, pressure: 0 });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health: clamp(1 - water, 0, 1),
        stats: {
          speedKnots: Math.round(Math.max(0, speed) * TO_KNOTS * 10) / 10,
          topSpeedKnots: Math.round(MAX_SPEED * 1.5 * TO_KNOTS),
          waterAboard: Math.round(water * 100) / 100,
          leakPerMinute: Math.round((0.0036 * tuning.leak + leak) * 60 * 1000) / 1000,
          bailPerSecond: BAIL_RATE,
          sheetAngle: Math.round(sheet * 100) / 100,
          wind: Math.round(windNow * 100) / 100,
          reefed: reefed ? 1 : 0,
          buoysLit: litCount(),
          tideSeconds: Math.max(0, Math.round(tuning.tide - time)),
          distanceSailed: Math.round(distance),
          patches,
          hull: Math.round(clamp(1 - leak / HULL_SCALE, 0, 1) * 100) / 100,
          seasSurfed: surfs,
          broaches,
          cratesSalvaged: salvaged,
          stormPeak: peak ? 1 : 0,
        },
      };
    },
  };
  camYaw = 0.6;
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'STORM',
  tagline: 'Relight the bay\'s buoys before the tide turns',
  briefing: 'The storm has put out the three buoys that guard the bay. Trim the sail to the wind, bail when seas break aboard, patch the hull after the rocks and surf the big seas. Relight all three and make harbour before the tide turns.',
  theme: { accent: '#ffb44c', ink: '#e8eef2', surface: '#0b1219' },
  actions: { primary: 'Bail', secondary: 'Reef', jump: 'Patch', dash: 'Surf', use: 'Light' },
  options: [
    { id: 'difficulty', label: 'Sea', choices: [{ id: 'squall', label: 'Squall' }, { id: 'breeze', label: 'Mild' }, { id: 'tempest', label: 'Gale' }] },
  ],
  setup,
};
