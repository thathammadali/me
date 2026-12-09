"use client";
import { useEffect, useRef } from "react";

type Pigment = {
  name: string;
  rgb: [number, number, number];
  edgeRgb: [number, number, number];
};

type SmudgeShape = "cloud" | "striped" | "ribbon" | "crescent" | "floral";

const SHAPES: SmudgeShape[] = ["cloud", "striped", "ribbon", "crescent", "floral"];

// Palette sampled from the owner's LinkedIn banner
const PIGMENTS: Pigment[] = [
  { name: "cerulean", rgb: [64, 166, 198], edgeRgb: [32, 128, 162] },
  { name: "periwinkle", rgb: [108, 122, 202], edgeRgb: [68, 84, 170] },
  { name: "amber", rgb: [222, 156, 74], edgeRgb: [192, 118, 42] },
  { name: "teal", rgb: [54, 156, 148], edgeRgb: [15, 118, 110] },
  { name: "rose", rgb: [210, 128, 138], edgeRgb: [176, 88, 102] },
];

type Lobe = {
  angle: number;
  distFactor: number;
  radiusFactor: number;
  phase: number;
  speed: number;
};

type SatelliteDot = {
  angle: number;
  distFactor: number;
  r: number;
  phase: number;
};

type AmbientSmudge = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseR: number;
  r: number;
  shape: SmudgeShape;
  pigment: Pigment;
  tintMix: [number, number, number];
  alpha: number;
  lobes: Lobe[];
  dots: SatelliteDot[];
  rotation: number;
  rotSpeed: number;
};

type ClickBloom = {
  x: number;
  y: number;
  r: number;
  maxR: number;
  age: number;
  life: number;
  shape: SmudgeShape;
  pigment: Pigment;
  lobes: Lobe[];
  rotation: number;
};

type Droplet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rgb: [number, number, number];
  alpha: number;
  age: number;
  life: number;
};

type TrailDot = {
  x: number;
  y: number;
  r: number;
  rgb: [number, number, number];
  alpha: number;
  age: number;
  life: number;
};

function makeLobes(count: number): Lobe[] {
  const lobes: Lobe[] = [];
  for (let i = 0; i < count; i++) {
    const baseAngle = (Math.PI * 2 * i) / count;
    lobes.push({
      angle: baseAngle + (Math.random() - 0.5) * 0.32,
      distFactor: 0.24 + Math.random() * 0.26,
      radiusFactor: 0.46 + Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
      speed: 0.55 + Math.random() * 0.45,
    });
  }
  return lobes;
}

function makeSatelliteDots(count: number): SatelliteDot[] {
  const dots: SatelliteDot[] = [];
  for (let i = 0; i < count; i++) {
    dots.push({
      angle: Math.random() * Math.PI * 2,
      distFactor: 1.05 + Math.random() * 0.42,
      r: 1.4 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return dots;
}

function rgba(rgb: [number, number, number], a: number) {
  return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${Math.max(0, Math.min(1, a)).toFixed(3)})`;
}

/** Soft feathered radial watercolor stamp used as the painterly building block for all shapes. */
function stampSoftDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rgb: [number, number, number],
  edgeRgb: [number, number, number],
  alpha: number,
) {
  if (r <= 0.5 || alpha <= 0.003) return;
  const g = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
  g.addColorStop(0, rgba(rgb, alpha * 0.52));
  g.addColorStop(0.64, rgba(rgb, alpha * 0.34));
  g.addColorStop(0.88, rgba(edgeRgb, alpha * 0.22));
  g.addColorStop(1, rgba(edgeRgb, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** Renders 5 distinct, smooth, painterly watercolor smudge silhouettes (no glitchiness). */
function drawSmudgeShape(
  ctx: CanvasRenderingContext2D,
  shape: SmudgeShape,
  x: number,
  y: number,
  r: number,
  rgb: [number, number, number],
  edgeRgb: [number, number, number],
  alpha: number,
  lobes: Lobe[],
  rotation: number,
  t: number,
) {
  if (alpha <= 0.004 || r <= 1) return;

  switch (shape) {
    case "cloud": {
      stampSoftDot(ctx, x, y, r * 0.92, rgb, edgeRgb, alpha * 0.85);
      for (let i = 0; i < lobes.length; i++) {
        const l = lobes[i];
        const breathe = Math.sin(t * l.speed + l.phase) * 0.06;
        const ang = l.angle + rotation;
        const lx = x + Math.cos(ang) * r * (l.distFactor + breathe);
        const ly = y + Math.sin(ang) * r * (l.distFactor + breathe);
        stampSoftDot(ctx, lx, ly, r * (l.radiusFactor + breathe * 0.35), rgb, edgeRgb, alpha * 0.72);
      }
      return;
    }

    case "striped": {
      // Painterly parallel tapered watercolor brush stripes
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      const bands = 4;
      for (let b = 0; b < bands; b++) {
        const norm = (b / (bands - 1)) * 2 - 1; // -1 .. +1
        const offsetY = norm * r * 0.56;
        const length = r * (1.28 - Math.abs(norm) * 0.32);
        const thickness = r * (0.21 + (b % 2) * 0.04);
        const wave = Math.sin(t * 0.8 + b * 1.3) * r * 0.05;

        const g = ctx.createLinearGradient(-length, offsetY, length, offsetY);
        g.addColorStop(0, rgba(edgeRgb, 0));
        g.addColorStop(0.18, rgba(edgeRgb, alpha * 0.42));
        g.addColorStop(0.5, rgba(rgb, alpha * 0.58));
        g.addColorStop(0.82, rgba(edgeRgb, alpha * 0.42));
        g.addColorStop(1, rgba(edgeRgb, 0));

        ctx.strokeStyle = g;
        ctx.lineWidth = thickness;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-length, offsetY + wave);
        ctx.quadraticCurveTo(0, offsetY - wave * 1.4, length, offsetY + wave * 0.6);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    case "ribbon": {
      // Smooth S-curve calligraphic watercolor brush swipe
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      const samples = 11;
      const span = r * 1.35;
      const sway = Math.sin(t * 0.7) * r * 0.08;
      for (let i = 0; i < samples; i++) {
        const u = i / (samples - 1); // 0 .. 1
        const sx = (u - 0.5) * 2 * span;
        const sy = Math.sin(u * Math.PI * 2) * r * 0.34 + sway * (u - 0.5);
        // Taper gracefully at both ends like a real brushstroke
        const taper = Math.sin(u * Math.PI);
        const sr = r * (0.14 + taper * 0.36);
        stampSoftDot(ctx, sx, sy, sr, rgb, edgeRgb, alpha * (0.45 + taper * 0.55));
      }
      ctx.restore();
      return;
    }

    case "crescent": {
      // Organic crescent / open watercolor ring wash with pooled outer curve
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      const steps = 9;
      const startA = -Math.PI * 0.72;
      const endA = Math.PI * 0.72;
      for (let i = 0; i < steps; i++) {
        const u = i / (steps - 1);
        const ang = startA + (endA - startA) * u;
        const swell = Math.sin(u * Math.PI);
        const dist = r * (0.52 + Math.sin(t * 0.6 + u * 3) * 0.04);
        const cx = Math.cos(ang) * dist;
        const cy = Math.sin(ang) * dist;
        const sr = r * (0.2 + swell * 0.34);
        stampSoftDot(ctx, cx, cy, sr, rgb, edgeRgb, alpha * (0.42 + swell * 0.58));
      }
      ctx.restore();
      return;
    }

    case "floral": {
      // Smooth 5-petal botanical watercolor blot
      const petals = 5;
      stampSoftDot(ctx, x, y, r * 0.44, edgeRgb, rgb, alpha * 0.65);
      for (let i = 0; i < petals; i++) {
        const ang = rotation + (Math.PI * 2 * i) / petals + Math.sin(t * 0.5 + i) * 0.05;
        const dist = r * (0.48 + Math.sin(t * 0.75 + i * 1.4) * 0.05);
        const px = x + Math.cos(ang) * dist;
        const py = y + Math.sin(ang) * dist;
        stampSoftDot(ctx, px, py, r * 0.5, rgb, edgeRgb, alpha * 0.78);
      }
      return;
    }
  }
}

/**
 * Interactive watercolor smudge field inspired by the owner's LinkedIn banner.
 * Compact, uniformly scaled smudges across 5 smooth painterly shapes that drift,
 * react to the futuristic paintbrush, blend on contact, and bloom on click.
 */
export default function WatercolorSmudges() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Compact, uniformly sized ambient smudges with all 5 distinct artistic shapes
    const count = w < 768 ? 6 : 10;
    const smudges: AmbientSmudge[] = Array.from({ length: count }, (_, i) => {
      const pigment = PIGMENTS[i % PIGMENTS.length];
      const shape = SHAPES[i % SHAPES.length];
      const baseR = (w < 768 ? 36 : 46) + (i % 3) * 7; // uniform compact range: ~46px - 60px
      return {
        x: ((i + 0.5) / count) * w + (Math.random() - 0.5) * 90,
        y: (0.14 + ((i * 0.37) % 0.72)) * h,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        baseR,
        r: baseR,
        shape,
        pigment,
        tintMix: [...pigment.rgb],
        alpha: 0.3 + (i % 3) * 0.035,
        lobes: makeLobes(5),
        dots: makeSatelliteDots(3),
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.0045,
      };
    });

    const blooms: ClickBloom[] = [];
    const droplets: Droplet[] = [];
    const trail: TrailDot[] = [];

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
    let activePigmentIdx = 0;
    let clickShapeIdx = 0;

    const broadcastBrushColor = (rgb: [number, number, number]) => {
      document.documentElement.style.setProperty(
        "--brush-pigment",
        `rgb(${Math.round(rgb[0])} ${Math.round(rgb[1])} ${Math.round(rgb[2])})`,
      );
    };
    broadcastBrushColor(PIGMENTS[0].rgb);

    const handleMove = (clientX: number, clientY: number) => {
      if (pointer.active) {
        const dx = clientX - pointer.x;
        const dy = clientY - pointer.y;
        pointer.vx = dx * 0.72 + pointer.vx * 0.28;
        pointer.vy = dy * 0.72 + pointer.vy * 0.28;
      } else {
        pointer.active = true;
      }
      pointer.x = clientX;
      pointer.y = clientY;

      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (speed > 1.5) {
        const p = PIGMENTS[activePigmentIdx % PIGMENTS.length];
        trail.push({
          x: pointer.x + (Math.random() - 0.5) * 3,
          y: pointer.y + (Math.random() - 0.5) * 3,
          r: Math.min(14, 5 + speed * 0.28),
          rgb: p.rgb,
          alpha: Math.min(0.24, 0.09 + speed * 0.004),
          age: 0,
          life: 0.75 + Math.random() * 0.35,
        });
        if (trail.length > 75) trail.shift();

        if (speed > 10 && Math.random() < 0.32 && droplets.length < 90) {
          droplets.push({
            x: pointer.x,
            y: pointer.y,
            vx: pointer.vx * 0.18 + (Math.random() - 0.5) * 2.2,
            vy: pointer.vy * 0.18 + (Math.random() - 0.5) * 2.2,
            r: 1.3 + Math.random() * 2,
            rgb: p.edgeRgb,
            alpha: 0.55,
            age: 0,
            life: 1.0 + Math.random() * 0.5,
          });
        }
      }
    };

    const spawnClickSplash = (x: number, y: number) => {
      activePigmentIdx = (activePigmentIdx + 1) % PIGMENTS.length;
      clickShapeIdx = (clickShapeIdx + 1) % SHAPES.length;
      const pigment = PIGMENTS[activePigmentIdx];
      const shape = SHAPES[clickShapeIdx];
      broadcastBrushColor(pigment.rgb);

      // Compact, refined click smudge bloom cycling through all 5 artistic shapes
      blooms.push({
        x,
        y,
        r: 10,
        maxR: 38 + Math.random() * 18,
        age: 0,
        life: 3.4 + Math.random() * 0.9,
        shape,
        pigment,
        lobes: makeLobes(5),
        rotation: Math.random() * Math.PI * 2,
      });
      if (blooms.length > 14) blooms.shift();

      const splashCount = 7 + Math.floor(Math.random() * 4);
      for (let i = 0; i < splashCount; i++) {
        const ang = (Math.PI * 2 * i) / splashCount + (Math.random() - 0.5) * 0.55;
        const spd = 1.6 + Math.random() * 3.4;
        droplets.push({
          x: x + Math.cos(ang) * 6,
          y: y + Math.sin(ang) * 6,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 1.4 + Math.random() * 2.4,
          rgb: i % 3 === 0 ? pigment.edgeRgb : pigment.rgb,
          alpha: 0.62,
          age: 0,
          life: 1.5 + Math.random() * 0.9,
        });
      }

      // Gentle radial fluid pulse into nearby ambient smudges
      for (const s of smudges) {
        const dx = s.x - x;
        const dy = s.y - y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 320) {
          const force = (1 - dist / 320) * 6.0;
          s.vx += (dx / dist) * force;
          s.vy += (dy / dist) * force;
          for (let c = 0; c < 3; c++) {
            s.tintMix[c] = s.tintMix[c] * 0.62 + pigment.rgb[c] * 0.38;
          }
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onMouseDown = (e: MouseEvent) => {
      if (e.button === 0) spawnClickSplash(e.clientX, e.clientY);
    };
    const onTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) spawnClickSplash(touch.clientX, touch.clientY);
    };
    const onMouseLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    let raf = 0;
    let lastTime = performance.now();
    let visible = document.visibilityState === "visible";

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      if (visible) {
        lastTime = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const frame = (now: number) => {
      if (!visible) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, w, h);

      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      const bridges: { ax: number; ay: number; bx: number; by: number; rgb: [number, number, number]; alpha: number; r: number }[] = [];

      // 1. Update ambient smudges + paintbrush wake + smudge-to-smudge interaction
      for (let i = 0; i < smudges.length; i++) {
        const a = smudges[i];

        a.vx += Math.sin(t * 0.42 + i * 1.7) * 0.02;
        a.vy += Math.cos(t * 0.36 + i * 2.1) * 0.02;

        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const reach = a.r + 175;
          if (dist < reach && dist > 1) {
            const influence = Math.pow(1 - dist / reach, 1.2);
            const nx = dx / dist;
            const ny = dy / dist;
            a.vx += pointer.vx * influence * 0.13 + nx * influence * 0.72 - ny * influence * 0.2;
            a.vy += pointer.vy * influence * 0.13 + ny * influence * 0.72 + nx * influence * 0.2;
            a.r += (a.baseR * 1.15 - a.r) * 0.08;
            a.rotation += influence * 0.022;

            if (dist < a.r * 0.95) {
              const pIdx = PIGMENTS.indexOf(a.pigment);
              if (pIdx >= 0 && pIdx !== activePigmentIdx) {
                activePigmentIdx = pIdx;
                broadcastBrushColor(a.tintMix);
              }
            }
          } else {
            a.r += (a.baseR - a.r) * 0.04;
          }
        } else {
          a.r += (a.baseR - a.r) * 0.04;
        }

        // Smudge-to-smudge repulsion, orbital swirl, pigment blending & bridge
        for (let j = i + 1; j < smudges.length; j++) {
          const b = smudges[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          const interactDist = (a.r + b.r) * 1.35;

          if (dist > 1 && dist < interactDist) {
            const overlap = 1 - dist / interactDist;
            const nx = dx / dist;
            const ny = dy / dist;

            const push = overlap * 0.6;
            const swirl = overlap * 0.22;
            a.vx -= nx * push - ny * swirl;
            a.vy -= ny * push + nx * swirl;
            b.vx += nx * push - ny * swirl;
            b.vy += ny * push + nx * swirl;

            const midRgb: [number, number, number] = [
              (a.tintMix[0] + b.tintMix[0]) * 0.5,
              (a.tintMix[1] + b.tintMix[1]) * 0.5,
              (a.tintMix[2] + b.tintMix[2]) * 0.5,
            ];
            for (let c = 0; c < 3; c++) {
              a.tintMix[c] += (midRgb[c] - a.tintMix[c]) * overlap * 0.08;
              b.tintMix[c] += (midRgb[c] - b.tintMix[c]) * overlap * 0.08;
            }

            if (overlap > 0.16) {
              bridges.push({
                ax: a.x,
                ay: a.y,
                bx: b.x,
                by: b.y,
                rgb: midRgb,
                alpha: overlap * 0.28,
                r: Math.min(a.r, b.r) * (0.4 + overlap * 0.3),
              });
            }

            if (overlap > 0.28 && Math.random() < 0.07 && droplets.length < 90) {
              const mx = (a.x + b.x) * 0.5;
              const my = (a.y + b.y) * 0.5;
              droplets.push({
                x: mx + (Math.random() - 0.5) * 16,
                y: my + (Math.random() - 0.5) * 16,
                vx: -ny * (Math.random() - 0.5) * 1.8,
                vy: nx * (Math.random() - 0.5) * 1.8,
                r: 1.4 + Math.random() * 2.2,
                rgb: midRgb,
                alpha: 0.48,
                age: 0,
                life: 1.4 + Math.random() * 0.7,
              });
            }
          }
        }

        for (let c = 0; c < 3; c++) {
          a.tintMix[c] += (a.pigment.rgb[c] - a.tintMix[c]) * 0.005;
        }

        a.vx *= 0.962;
        a.vy *= 0.962;
        const maxSpeed = 7.2;
        const sp = Math.hypot(a.vx, a.vy);
        if (sp > maxSpeed) {
          a.vx = (a.vx / sp) * maxSpeed;
          a.vy = (a.vy / sp) * maxSpeed;
        }

        a.x += a.vx;
        a.y += a.vy;
        a.rotation += a.rotSpeed;

        const pad = a.r * 0.5;
        if (a.x < pad) {
          a.x = pad;
          a.vx = Math.abs(a.vx) * 0.75 + 0.25;
        } else if (a.x > w - pad) {
          a.x = w - pad;
          a.vx = -Math.abs(a.vx) * 0.75 - 0.25;
        }
        if (a.y < pad) {
          a.y = pad;
          a.vy = Math.abs(a.vy) * 0.75 + 0.25;
        } else if (a.y > h - pad) {
          a.y = h - pad;
          a.vy = -Math.abs(a.vy) * 0.75 - 0.25;
        }
      }

      ctx.globalCompositeOperation = "multiply";

      // Draw ambient smudges + delicate orbiting micro-dots
      for (const s of smudges) {
        drawSmudgeShape(ctx, s.shape, s.x, s.y, s.r, s.tintMix, s.pigment.edgeRgb, s.alpha, s.lobes, s.rotation, t);
        for (const d of s.dots) {
          const ang = d.angle + s.rotation * 1.4;
          const dist = s.r * d.distFactor + Math.sin(t * 1.1 + d.phase) * 4;
          const dx = s.x + Math.cos(ang) * dist;
          const dy = s.y + Math.sin(ang) * dist;
          ctx.fillStyle = rgba(s.pigment.edgeRgb, s.alpha * 0.75);
          ctx.beginPath();
          ctx.arc(dx, dy, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw pigment interaction bridges
      for (const br of bridges) {
        const mx = (br.ax + br.bx) * 0.5;
        const my = (br.ay + br.by) * 0.5;
        const g = ctx.createRadialGradient(mx, my, 2, mx, my, br.r);
        g.addColorStop(0, rgba(br.rgb, br.alpha));
        g.addColorStop(1, rgba(br.rgb, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mx, my, br.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw delicate wet brush stroke trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const tr = trail[i];
        tr.age += dt;
        if (tr.age >= tr.life) {
          trail.splice(i, 1);
          continue;
        }
        const p = tr.age / tr.life;
        const a = tr.alpha * (1 - p) * (1 - p);
        const rad = tr.r * (1 + p * 0.65);
        const g = ctx.createRadialGradient(tr.x, tr.y, 0, tr.x, tr.y, rad);
        g.addColorStop(0, rgba(tr.rgb, a));
        g.addColorStop(1, rgba(tr.rgb, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Draw compact click smudge blooms
      for (let i = blooms.length - 1; i >= 0; i--) {
        const b = blooms[i];
        b.age += dt;
        if (b.age >= b.life) {
          blooms.splice(i, 1);
          continue;
        }
        const progress = b.age / b.life;
        const grow = 1 - Math.pow(1 - Math.min(1, b.age / 0.45), 3);
        b.r = 10 + (b.maxR - 10) * grow;
        const fade = progress < 0.14 ? progress / 0.14 : Math.pow(1 - (progress - 0.14) / 0.86, 1.35);
        drawSmudgeShape(ctx, b.shape, b.x, b.y, b.r, b.pigment.rgb, b.pigment.edgeRgb, 0.48 * fade, b.lobes, b.rotation, t);
      }

      // 4. Draw delicate splatter droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.age += dt;
        if (d.age >= d.life) {
          droplets.splice(i, 1);
          continue;
        }
        d.vx *= 0.92;
        d.vy *= 0.92;
        d.x += d.vx;
        d.y += d.vy;
        const fade = 1 - d.age / d.life;
        ctx.fillStyle = rgba(d.rgb, d.alpha * fade);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
