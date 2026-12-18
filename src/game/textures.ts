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
