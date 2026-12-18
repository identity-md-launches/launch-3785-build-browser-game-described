// Every texture in STORM, drawn on canvases the kit hands out.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** A small seeded random, so the bay is the same every run. */
export function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finish(canvas: HTMLCanvasElement, repeat: number): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  texture.anisotropy = 4;
  return texture;
}

/** Wet dark rock with pale lichen and streaks. */
export function rockTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rand = seeded(7);
    ctx.fillStyle = '#2b2f33';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1400; i += 1) {
      const v = 30 + Math.floor(rand() * 40);
      ctx.fillStyle = `rgba(${v}, ${v + 4}, ${v + 8}, ${0.25 + rand() * 0.4})`;
      const r = 1 + rand() * 7;
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 60; i += 1) {
      ctx.fillStyle = `rgba(150, 160, 130, ${0.08 + rand() * 0.12})`;
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, 2 + rand() * 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(10, 12, 14, 0.5)';
    for (let i = 0; i < 40; i += 1) {
      ctx.lineWidth = 0.5 + rand() * 1.5;
      ctx.beginPath();
      const x = rand() * size;
      ctx.moveTo(x, rand() * size);
      ctx.lineTo(x + (rand() - 0.5) * 30, rand() * size);
      ctx.stroke();
    }
  }
  return finish(canvas, 2);
}

/** Dressed stone blocks for the breakwater and quay. */
export function stoneTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rand = seeded(19);
    ctx.fillStyle = '#1c1f22';
    ctx.fillRect(0, 0, size, size);
    const rows = 6;
    const rowH = size / rows;
    for (let r = 0; r < rows; r += 1) {
      let x = r % 2 === 0 ? 0 : -24;
      while (x < size) {
        const w = 30 + rand() * 34;
        const v = 52 + Math.floor(rand() * 30);
        ctx.fillStyle = `rgb(${v}, ${v + 2}, ${v + 4})`;
        ctx.fillRect(x + 2, r * rowH + 2, w - 4, rowH - 4);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fillRect(x + 2, r * rowH + 2, w - 4, 3);
        x += w;
      }
    }
    ctx.fillStyle = 'rgba(40, 70, 50, 0.35)';
    ctx.fillRect(0, size - 30, size, 30);
  }
  return finish(canvas, 1);
}

/** Planks for the hull and the quay deck. */
export function woodTexture(kit: Kit, tint: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rand = seeded(31);
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 16) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.fillRect(0, y, size, 1.5);
      for (let i = 0; i < 14; i += 1) {
        ctx.fillStyle = `rgba(${rand() < 0.5 ? '0, 0, 0' : '255, 230, 200'}, ${0.04 + rand() * 0.06})`;
        ctx.fillRect(0, y + 2 + rand() * 12, size, 1);
      }
    }
  }
  return finish(canvas, 1);
}

/** Red and white bands for the buoys. */
export function bandTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 128);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = i % 2 === 0 ? '#b3261e' : '#e6e1d6';
      ctx.fillRect(0, i * 32, 64, 32);
    }
    const rand = seeded(5);
    for (let i = 0; i < 200; i += 1) {
      ctx.fillStyle = `rgba(30, 20, 10, ${rand() * 0.25})`;
      ctx.fillRect(rand() * 64, rand() * 128, 2, 1 + rand() * 6);
    }
  }
  const texture = finish(canvas, 1);
  texture.repeat.set(1, 1);
  return texture;
}

/** Tanned sailcloth with seams. */
export function sailTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c98a4b';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 18) {
      ctx.fillStyle = 'rgba(90, 40, 15, 0.45)';
      ctx.fillRect(0, y, size, 2);
    }
    const rand = seeded(11);
    for (let i = 0; i < 300; i += 1) {
      ctx.fillStyle = `rgba(80, 40, 10, ${rand() * 0.12})`;
      ctx.fillRect(rand() * size, rand() * size, 3, 3);
    }
  }
  const texture = finish(canvas, 1);
  return texture;
}

/** A soft round glow for halos and lamp flares. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.25, 'rgba(255, 255, 255, 0.45)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Lit and dark windows on a wall. */
export function windowTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 64);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rand = seeded(seed);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 64, 64);
    for (let y = 0; y < 2; y += 1) {
      for (let x = 0; x < 3; x += 1) {
        if (rand() < 0.55) {
          ctx.fillStyle = rand() < 0.5 ? '#ffb45a' : '#ffd38a';
          ctx.fillRect(6 + x * 20, 10 + y * 28, 10, 14);
        }
      }
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** A mottled, weathered surface in one tint: paint, oilskin, varnished spars, iron. */
export function weatheredTexture(kit: Kit, tint: string, seed: number, streaks = true): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rand = seeded(seed);
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 260; i += 1) {
      const dark = rand() < 0.55;
      ctx.fillStyle = dark ? `rgba(0, 0, 0, ${0.04 + rand() * 0.1})` : `rgba(255, 245, 225, ${0.03 + rand() * 0.07})`;
      const r = 2 + rand() * 9;
      ctx.beginPath();
      ctx.arc(rand() * size, rand() * size, r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (streaks) {
      for (let i = 0; i < 40; i += 1) {
        ctx.fillStyle = `rgba(20, 14, 8, ${0.05 + rand() * 0.12})`;
        ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 1.5, 10 + rand() * 40);
      }
    }
  }
  return finish(canvas, 1);
}

/** Rows of wet slates for the roofs of the town. */
export function slateTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rand = seeded(77);
    ctx.fillStyle = '#17181b';
    ctx.fillRect(0, 0, size, size);
    const rowH = 12;
    for (let r = 0; r * rowH < size; r += 1) {
      let x = r % 2 === 0 ? 0 : -8;
      while (x < size) {
        const w = 14 + rand() * 6;
        const v = 44 + Math.floor(rand() * 26);
        ctx.fillStyle = `rgb(${v + 6}, ${v - 4}, ${v - 8})`;
        ctx.fillRect(x + 1, r * rowH + 1, w - 2, rowH - 1);
        ctx.fillStyle = 'rgba(160, 190, 210, 0.08)';
        ctx.fillRect(x + 1, r * rowH + rowH - 3, w - 2, 2);
        if (rand() < 0.15) {
          ctx.fillStyle = 'rgba(70, 90, 50, 0.4)';
          ctx.fillRect(x + 2, r * rowH + 2, 4 + rand() * 6, 4);
        }
        x += w;
      }
    }
  }
  return finish(canvas, 2);
}

/** Rough turf, gorse and bare earth for the headland behind the town. */
export function turfTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const rand = seeded(53);
    ctx.fillStyle = '#25301f';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 900; i += 1) {
      const tone = rand();
      ctx.fillStyle = tone < 0.5 ? `rgba(60, 78, 40, ${0.2 + rand() * 0.3})` : tone < 0.8 ? `rgba(20, 26, 16, ${0.3 + rand() * 0.3})` : `rgba(90, 76, 52, ${0.2 + rand() * 0.25})`;
      ctx.fillRect(rand() * size, rand() * size, 2 + rand() * 6, 1 + rand() * 3);
    }
    // A worn track or two.
    ctx.strokeStyle = 'rgba(80, 66, 48, 0.5)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.3);
    ctx.bezierCurveTo(size * 0.3, size * 0.2, size * 0.6, size * 0.6, size, size * 0.5);
    ctx.stroke();
  }
  return finish(canvas, 6);
}

/** A gull's wing from above: pale grey, dark tips, white trailing edge. u runs root to tip. */
export function wingTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 32);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 64, 0);
    g.addColorStop(0, '#c9ced3');
    g.addColorStop(0.7, '#a9b0b7');
    g.addColorStop(0.82, '#1c1d20');
    g.addColorStop(1, '#0c0c0e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 32);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.fillRect(0, 26, 50, 6);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Bright at one end of the v axis, fading to nothing at the other: for beams of light that thin with distance. */
export function fadeTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(8, 128);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.25, 'rgba(150, 150, 150, 1)');
    g.addColorStop(1, 'rgba(0, 0, 0, 1)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 8, 128);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
