// STORM: sail a small boat across a storm-wracked bay, relight its three dead
// buoys and get back into harbour before the tide turns.
//
// This file is the rules of a run: sailing, water aboard, the sea's big waves,
// gusts, the tide and the win and the loss. The sea and the sky are in
// ocean.ts, the bay in bay.ts, the boat in boat.ts, waterspouts in spouts.ts,
// sound in audio.ts and the HUD drawing in overlay.ts.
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
import { buildSea, FOG_COLOR, seaHeight } from './ocean';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { Spouts } from './spouts';

/** Top speed in a full breeze, units (metres) a second. */
const MAX_SPEED = 13;
const LIGHT_RANGE = 12;
const LIGHT_SECONDS = 1.5;
const BAIL_RATE = 0.12;
const TO_KNOTS = 1.94;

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

interface Tuning {
  tide: number;
  storm: number;
  rogueGap: number;
  spouts: number;
  leak: number;
  scoreScale: number;
}

const TUNING: Record<'squall' | 'tempest', Tuning> = {
  squall: { tide: 390, storm: 0, rogueGap: 27, spouts: 0, leak: 1, scoreScale: 1 },
  tempest: { tide: 330, storm: 0.18, rogueGap: 21, spouts: 1, leak: 1.25, scoreScale: 1.4 },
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
  const particles = new Particles(kit.quality === 'low' ? 900 : 2400);
  scene.add(particles.points);
  const sound = createSound(kit);

  // ---- run state -------------------------------------------------------------
  let tuning = TUNING.squall;
  let hardMode = false;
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
      sound.play('thunder', near);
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

  const animate = (dt: number) => {
    updateWeather(dt);
    settleBoat(dt);
    const wr = wrap(windAngle - heading);
    boat.update(dt, { time: sea.state.time, boom: Math.min(sheet, Math.PI - Math.abs(wr) + 0.1), fill: irons ? 0.05 : clamp(1 - luff, 0.1, 1) * Math.min(1, windNow), luff, reefed, water, bailing: !over && started && bailing, rudder, windRelative: wr, hurt });
    boat.group.updateMatrixWorld(true);
    boat.lantern.getWorldPosition(scratch);
    bay.lantern.position.copy(scratch);
    spouts.update(dt, sea.state.time, wind.x, wind.y, pos.x, pos.y, pressure > 0.55 ? (pressure - 0.55) * 1.6 : 0, flash);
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
      { label: 'Time at sea', value: clock(time) },
      { label: 'Tide left', value: clock(Math.max(0, tuning.tide - time)) },
      { label: 'Big seas met', value: String(seasMet) },
      { label: 'Rocks struck', value: String(rocksHit) },
      { label: 'Water bailed', value: `${Math.round(bailed * 100)} buckets` },
    ];
    const slot = hardMode ? 'bestTempest' : 'best';
    kit.store.set(slot, Math.max(Math.floor(score), Number(kit.store.get(slot)) || 0));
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
      kit.hud.say('All three buoys burn. Run for the harbour before the tide turns.', 6);
    } else {
      kit.hud.say(`${b.name} is burning. ${bay.buoys.length - lit} to go, and the storm is building.`, 5);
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
    leak += (0.0008 + k * 0.0016) * tuning.leak;
    speed *= 0.25;
    drift.set(nx * (3 + impact * 0.4), nz * (3 + impact * 0.4));
    hurt = 1;
    rocksHit += 1;
    if (!kit.reducedMotion) shake = Math.max(shake, 0.5 * k + 0.2);
    sound.play('crunch', k);
    particles.burst(pos.x - nx * 2, heave + 0.6, pos.y - nz * 2, 30, 6, 1, 0.5, 0.6, 0.55, 0.5);
    kit.hud.say(words, 3);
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
      hardMode = options.difficulty === 'tempest';
      tuning = hardMode ? TUNING.tempest : TUNING.squall;
      pos.set(START.x, START.z);
      drift.set(0, 0);
      // Set off on a reach, the wind on the beam and the bow towards the open bay.
      heading = wrap(windAngle + (Math.cos(windAngle + Math.PI / 2) < 0 ? Math.PI / 2 : -Math.PI / 2));
      speed = 4; rudder = 0; sheet = 0.7; reefed = false; water = 0; leak = 0;
      time = 0; score = 0; progress = 0; over = false; started = true;
      gust = 0; gustIn = 14; gustHold = 0; heel = 0; luff = 0;
      rogueIn = hardMode ? 18 : 22; rogueActive = false; rogueAmp = 0; rogueHitDone = true; sea.state.rogue.height = 0;
      boltIn = 3; flash = 0; flashTarget = 0; hurt = 0; shake = 0; bumpCool = 0;
      channel = 0; channelFor = -1; promptFor = -1; heelWarned = 0; spoutWarned = 0; tideWarned = 0;
      rocksHit = 0; seasMet = 0; bailed = 0; distance = 0; pressure = 0; homeFrom = 1;
      camYaw = 0; camPitch = 0.3; lookRest = 0;
      bay.reset();
      spouts.clear();
      for (let i = 0; i < 1 + tuning.spouts; i += 1) spawnSpout();
      particles.clear();
      placeCamera(0, true);
      const bestScore = Number(kit.store.get(hardMode ? 'bestTempest' : 'best')) || 0;
      kit.hud.say(`Three buoys are dark. Sail out, relight them, and come home.${bestScore > 0 ? ` Best so far: ${bestScore}.` : ''}`, 6);
    },
    update(dt: number, input: InputState) {
      time += dt;
      hurt = Math.max(0, hurt - dt * 2);
      bumpCool = Math.max(0, bumpCool - dt);
      const lit = litCount();
      pressure = clamp((time / tuning.tide) * 0.75 + lit * 0.1, 0, 1);
      const tideLeft = tuning.tide - time;

      // ---- the helm and the sheet ----
      bailing = input.held('primary') && water > 0.005;
      const hands = bailing ? 0.45 : 1;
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
      const target = drive * MAX_SPEED * (1 - water * 0.5);
      speed += (target - speed) * Math.min(1, dt * (target > speed ? 0.45 : 0.7));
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
        if (!reefed && heel > 0.65) kit.hud.say('Gust coming. Ease the sheet or reef.', 2.5);
      }
      heelWarned = Math.max(0, heelWarned - dt);
      if (heel > 1) {
        water = Math.min(1, water + (heel - 1) * 0.16 * dt);
        if (Math.random() < dt * 20) {
          const lee = Math.sin(wr) >= 0 ? 1 : -1;
          particles.emit({ x: pos.x + Math.cos(heading) * lee * 1.3, y: heave + 0.3, z: pos.y - Math.sin(heading) * lee * 1.3, vx: 0, vy: 2, vz: 0, life: 0.6, size: 0.4, r: 0.5, g: 0.6, b: 0.65, lift: -6 });
        }
        if (heelWarned <= 0) { heelWarned = 6; kit.hud.say('She is laid over and shipping water. Ease out or reef.', 3); }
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
      if (spoutDistance < 60 && spoutWarned <= 0) { spoutWarned = 12; kit.hud.say('Waterspout close by. It drags you in: sail across its pull.', 3.5); }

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
        rogueIn = tuning.rogueGap - pressure * 9 + Math.random() * 5;
        const a = windAngle + (Math.random() - 0.5) * 1.6;
        rogueDirX = Math.sin(a);
        rogueDirZ = Math.cos(a);
        rogueFront = pos.x * rogueDirX + pos.y * rogueDirZ - 150;
        rogueAmp = 2.4 + pressure * 1.8 + tuning.storm * 2;
        rogueActive = true;
        rogueAge = 0;
        rogueHitDone = false;
        sound.play('warn');
        kit.hud.say(`A big sea is coming from the ${compassOf(-rogueDirX, -rogueDirZ)}. Turn your bow into it.`, 4.5);
      }
      if (rogueActive && !rogueHitDone && rogueFront >= pos.x * rogueDirX + pos.y * rogueDirZ - 2) {
        rogueHitDone = true;
        seasMet += 1;
        const meet = -(forwardX() * rogueDirX + forwardZ() * rogueDirZ);
        const size = rogueAmp / 3;
        let shipped = 0.3;
        let words = 'Caught beam-on! She is half full.';
        if (meet > 0.72) { shipped = 0.05; words = 'Took it on the bow. Well met.'; score += Math.round(60 * tuning.scoreScale); }
        else if (meet < -0.72) { shipped = 0.13; words = 'It broke over the stern.'; }
        water = Math.min(1, water + shipped * size);
        drift.x += rogueDirX * 6 * size;
        drift.y += rogueDirZ * 6 * size;
        speed *= meet > 0.72 ? 0.6 : 0.8;
        if (!kit.reducedMotion) shake = Math.max(shake, 0.25 + shipped * 1.6);
        sound.play('crash', 0.5 + shipped * 1.6);
        particles.burst(pos.x, heave + 1, pos.y, 70, 8, 1.2, 0.7, 0.6, 0.66, 0.72, -4);
        kit.hud.say(words, 3);
      }

      // ---- water aboard ----
      const rain = (0.0036 + pressure * 0.0024) * tuning.leak;
      water = clamp(water + (rain + leak) * dt, 0, 1);
      if (bailing) {
        const out = Math.min(water, BAIL_RATE * dt);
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
      if (near >= 0 && near !== promptFor) {
        const word = input.device === 'touch' ? 'Hold Light' : input.device === 'gamepad' ? 'Hold X' : 'Hold E';
        kit.hud.say(`${word} to relight ${bay.buoys[near].name}.`, 3);
      }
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

      // ---- spouts gather as the storm builds ----
      const wanted = 1 + tuning.spouts + litCount() + (pressure > 0.6 ? 1 : 0);
      if (spouts.list.length < wanted && time > 10) spawnSpout();

      // ---- the tide ----
      if (tideLeft < 90 && tideWarned < 1) { tideWarned = 1; sound.play('tide'); kit.hud.say('A minute and a half until the tide turns.', 4); }
      if (tideLeft < 30 && tideWarned < 2) { tideWarned = 2; sound.play('tide'); kit.hud.say('Thirty seconds of tide left!', 4); }

      // ---- score and progress ----
      score += dt * Math.max(0, speed) * 0.4;
      const nowLit = litCount();
      let now = (nowLit / 3) * 0.75;
      if (nowLit === 3) now = 0.75 + 0.24 * clamp(1 - Math.hypot(pos.x - BASIN.x, pos.y - BASIN.z) / homeFrom, 0, 1);
      progress = Math.max(progress, now);

      placeCamera(dt, false);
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
      hud.meter('tide', 'Tide', clamp(tideLeft / tuning.tide, 0, 1));
      hud.counter('buoys', 'Buoys', `${nowLit} / 3`);
      hud.counter('speed', 'Speed', `${Math.max(0, speed * TO_KNOTS).toFixed(1)} kn`);
      hud.counter('score', 'Score', String(Math.floor(score)));
      const markers: Marker[] = [];
      for (const b of bay.buoys) if (!b.lit) markers.push({ x: b.x, y: 8, z: b.z, color: 'rgba(255, 186, 96, 0.95)', label: b.name });
      if (nowLit === 3) markers.push({ x: BASIN.x, y: 6, z: BASIN.z - 10, color: 'rgba(150, 230, 170, 0.95)', urgent: true, label: 'Harbour' });
      const relWindFrom = wrap(-(wr + Math.PI));
      const seaFrom = rogueActive && !rogueHitDone ? wrap(-(wrap(Math.atan2(rogueDirX, rogueDirZ) - heading) + Math.PI)) : null;
      const ring = near >= 0 && channel > 0 ? { x: bay.buoys[near].x, y: 7, z: bay.buoys[near].z, progress: channel / LIGHT_SECONDS } : null;
      drawOverlay(hud.canvas, hud.layout(), {
        camera, markers, playerX: pos.x, playerZ: pos.y, health: 1 - water, hurt, channel: ring, reducedMotion: kit.reducedMotion, time: sea.state.time,
        gauge: { windFrom: relWindFrom, wind: windNow, boom: sheet, best, irons, gust: gust > 0.3, reefed, seaFrom },
      });

      sound.update(dt, { wind: windNow, rain: 0.45 + pressure * 0.55, speed: clamp(speed / MAX_SPEED, 0, 1), luff: luff * Math.min(1, windNow), spout: clamp(1 - spoutDistance / 90, 0, 1), lit: nowLit, water, bailing });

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
      sound.update(dt, { wind: windNow, rain: 0.5, speed: 0, luff: 0.2, spout: 0, lit: litCount(), water, bailing: false });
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
  briefing: 'The storm has put out the three buoys that guard the bay. Sail out, read the wind, trim the sail and bail when the big seas break over you. Relight all three and get back inside the harbour before the tide turns.',
  theme: { accent: '#ffb44c', ink: '#e8eef2', surface: '#0b1219' },
  actions: { primary: 'Bail', secondary: 'Reef', use: 'Light' },
  options: [
    { id: 'difficulty', label: 'Weather', choices: [{ id: 'squall', label: 'Squall' }, { id: 'tempest', label: 'Tempest' }] },
  ],
  setup,
};
