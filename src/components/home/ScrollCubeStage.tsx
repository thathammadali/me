"use client";
import type { MotionValue } from "motion/react";
import { useEffect, useRef } from "react";

export type RenderStyle = "shaded" | "wireframe" | "xray";

type Vec3 = [number, number, number];
type Vec2 = { x: number; y: number; z: number };

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  // Rotate around Y (yaw)
  const x1 = p[0] * cy - p[2] * sy;
  const z1 = p[0] * sy + p[2] * cy;
  const y1 = p[1];

  // Rotate around X (pitch)
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;

  return [x1, y2, z2];
}

function project(p: Vec3, yaw: number, pitch: number, cx: number, cy: number, scale: number, camDist: number): Vec2 {
  const [rx, ry, rz] = rotatePoint(p, yaw, pitch);
  const perspective = camDist / Math.max(0.8, camDist - rz);
  return {
    x: cx + rx * scale * perspective,
    y: cy - ry * scale * perspective,
    z: rz,
  };
}

function faceNormal(a: Vec3, b: Vec3, c: Vec3): Vec3 {
  const ux = b[0] - a[0];
  const uy = b[1] - a[1];
  const uz = b[2] - a[2];
  const vx = c[0] - a[0];
  const vy = c[1] - a[1];
  const vz = c[2] - a[2];
  const nx = uy * vz - uz * vy;
  const ny = uz * vx - ux * vz;
  const nz = ux * vy - uy * vx;
  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

export type TelemetrySnapshot = {
  phase: 0 | 1 | 2;
  extrusion: number;
  floor: number;
  elevation: number;
  yawDeg: number;
  pitchDeg: number;
  interactive: boolean;
};

/**
 * Uniform, continuous 60fps 3D perspective stage driven by scroll progress [0..1]:
 * - 0.00..0.36 (Model): flat 2D plane extrudes smoothly along +Y into a full 3D cube.
 * - 0.36..0.68 (Place): perspective studio/AR floor expands beneath and the cube settles onto it with a contact shadow.
 * - 0.68..1.00 (Ship): interactive product mode — drag to orbit 360° with momentum, zoom, switch shading styles.
 */
export default function ScrollCubeStage({
  progress,
  renderStyle,
  autoSpin,
  zoom,
  resetNonce,
  onTelemetry,
}: {
  progress: MotionValue<number>;
  renderStyle: RenderStyle;
  autoSpin: boolean;
  zoom: number;
  resetNonce: number;
  onTelemetry?: (t: TelemetrySnapshot) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const styleRef = useRef<RenderStyle>(renderStyle);
  const spinRef = useRef(autoSpin);
  const zoomRef = useRef(zoom);
  const telemetryRef = useRef(onTelemetry);

  styleRef.current = renderStyle;
  spinRef.current = autoSpin;
  zoomRef.current = zoom;
  telemetryRef.current = onTelemetry;

  // Interactive user orbit offsets applied smoothly once in Ship phase (or anytime the user drags)
  const orbitRef = useRef({
    userYaw: 0,
    userPitch: 0,
    velYaw: 0,
    velPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    spinAngle: 0,
  });

  useEffect(() => {
    orbitRef.current.userYaw = 0;
    orbitRef.current.userPitch = 0;
    orbitRef.current.velYaw = 0;
    orbitRef.current.velPitch = 0;
    orbitRef.current.spinAngle = 0;
  }, [resetNonce]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = canvas.clientWidth;
    let h = canvas.clientHeight;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Drag to rotate 3D cube & floor
    const onPointerDown = (e: PointerEvent) => {
      const p = progress.get();
      if (p < 0.62) return; // Keep Model & Place scroll-pure; unlock interactive drag as Ship begins
      orbitRef.current.dragging = true;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      orbitRef.current.velYaw = 0;
      orbitRef.current.velPitch = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!orbitRef.current.dragging) return;
      const dx = e.clientX - orbitRef.current.lastX;
      const dy = e.clientY - orbitRef.current.lastY;
      orbitRef.current.lastX = e.clientX;
      orbitRef.current.lastY = e.clientY;
      // Natural drag: dragging left rotates the front face left; dragging down tilts toward overhead top view
      const dyaw = -dx * 0.0095;
      const dpitch = dy * 0.0075;
      orbitRef.current.userYaw += dyaw;
      orbitRef.current.userPitch = clamp(orbitRef.current.userPitch + dpitch, -0.35, 0.92);
      orbitRef.current.velYaw = dyaw;
      orbitRef.current.velPitch = dpitch;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!orbitRef.current.dragging) return;
      orbitRef.current.dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    let raf = 0;
    let lastReport = 0;
    let lastTime = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      const p = clamp(progress.get(), 0, 1);

      // Continuous phase parameters (uniform, zero jumps)
      const extrude = easeInOutCubic(clamp((p - 0.04) / 0.30, 0, 1));
      const floorScale = easeOutCubic(clamp((p - 0.35) / 0.16, 0, 1));
      const settle = easeInOutCubic(clamp((p - 0.48) / 0.17, 0, 1));
      const shipMix = easeOutCubic(clamp((p - 0.66) / 0.12, 0, 1));

      const phase: 0 | 1 | 2 = p < 0.36 ? 0 : p < 0.67 ? 1 : 2;
      const interactive = p >= 0.62;

      // Apply user momentum & optional auto-spin smoothly inside Ship phase
      const orb = orbitRef.current;
      if (!orb.dragging) {
        orb.userYaw += orb.velYaw;
        orb.userPitch = clamp(orb.userPitch + orb.velPitch, -0.35, 0.92);
        orb.velYaw *= 0.93;
        orb.velPitch *= 0.93;
        if (interactive && spinRef.current) {
          orb.spinAngle -= dt * 0.42;
        }
      }

      // Base scroll-choreographed camera: starts from steep top-down view (+1.18 rad) on the flat plane,
      // smoothly lowers into elevated 3/4 view (+0.52 rad) as it extrudes, and grounds at +0.42 rad on the floor.
      const baseYaw = lerp(0.45, 0.72, extrude) + lerp(0, 0.22, floorScale) + lerp(0, 0.12, shipMix);
      const basePitch = lerp(1.18, 0.52, extrude) - lerp(0, 0.10, settle);

      const yaw = baseYaw + (orb.userYaw + orb.spinAngle) * shipMix;
      const pitch = clamp(basePitch + orb.userPitch * shipMix, 0.08, 1.38);

      // Position the 3D stage strictly inside the safe zone below the top heading and right of the left description
      const topSafe = w >= 768 ? 275 : 235;
      const bottomSafe = 125;
      const availH = Math.max(200, h - topSafe - bottomSafe);
      const cx = w >= 900 ? w * 0.63 : w * 0.5;
      const cy = topSafe + availH * 0.62;
      const baseScale = Math.min(w * (w >= 900 ? 0.135 : 0.2), availH * 0.255) * lerp(1, zoomRef.current, shipMix);
      const camDist = 7.4;

      // Cube geometry dimensions in 3D world space:
      // Floor plane rests at y = -0.85.
      // During Model: plane starts at y = -0.25 and extrudes upward to height = 1.7.
      // During Place: cube descends smoothly from floating (-0.25) onto the floor (-0.85).
      const floorY = -0.88;
      const floatHeight = lerp(0.58, 0, settle);
      const baseY = floorY + floatHeight;
      const cubeHalf = 0.88;
      const cubeH = 1.76 * extrude;
      const topY = baseY + cubeH;

      ctx.clearRect(0, 0, w, h);

      const proj = (pt: Vec3) => project(pt, yaw, pitch, cx, cy, baseScale, camDist);

      // ================================================================
      // 1. FLOOR PLANE (introduced smoothly during Place, persists in Ship)
      // ================================================================
      if (floorScale > 0.005) {
        const gridExtent = 3.6 * floorScale;
        const gridStep = 0.6;
        const lines = Math.floor(gridExtent / gridStep);

        ctx.save();
        // Subtle translucent floor surface
        const fc1 = proj([-gridExtent, floorY, -gridExtent]);
        const fc2 = proj([gridExtent, floorY, -gridExtent]);
        const fc3 = proj([gridExtent, floorY, gridExtent]);
        const fc4 = proj([-gridExtent, floorY, gridExtent]);
        ctx.beginPath();
        ctx.moveTo(fc1.x, fc1.y);
        ctx.lineTo(fc2.x, fc2.y);
        ctx.lineTo(fc3.x, fc3.y);
        ctx.lineTo(fc4.x, fc4.y);
        ctx.closePath();
        ctx.fillStyle = `rgba(227, 230, 232, ${(0.55 * floorScale).toFixed(3)})`;
        ctx.fill();

        // Perspective grid lines
        ctx.lineWidth = 1;
        for (let i = -lines; i <= lines; i++) {
          const coord = i * gridStep;
          const isAxis = i === 0;
          const fade = 1 - Math.abs(coord) / (gridExtent + 0.5);
          ctx.strokeStyle = isAxis
            ? `rgba(15, 118, 110, ${(0.36 * floorScale).toFixed(3)})`
            : `rgba(17, 21, 26, ${(0.14 * fade * floorScale).toFixed(3)})`;

          const a1 = proj([coord, floorY, -gridExtent]);
          const a2 = proj([coord, floorY, gridExtent]);
          ctx.beginPath();
          ctx.moveTo(a1.x, a1.y);
          ctx.lineTo(a2.x, a2.y);
          ctx.stroke();

          const b1 = proj([-gridExtent, floorY, coord]);
          const b2 = proj([gridExtent, floorY, coord]);
          ctx.beginPath();
          ctx.moveTo(b1.x, b1.y);
          ctx.lineTo(b2.x, b2.y);
          ctx.stroke();
        }

        // Calibration AR ring & interactive orbit ring on the floor
        const ringSegments = 64;
        const drawFloorRing = (radius: number, color: string, lineWidth: number, dashed = false) => {
          ctx.beginPath();
          ctx.setLineDash(dashed ? [6, 6] : []);
          for (let i = 0; i <= ringSegments; i++) {
            const a = (Math.PI * 2 * i) / ringSegments;
            const pt = proj([Math.cos(a) * radius, floorY, Math.sin(a) * radius]);
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.strokeStyle = color;
          ctx.lineWidth = lineWidth;
          ctx.stroke();
          ctx.setLineDash([]);
        };

        drawFloorRing(1.65 * floorScale, `rgba(15, 118, 110, ${(0.42 * floorScale).toFixed(3)})`, 1.2, true);
        if (shipMix > 0.05) {
          drawFloorRing(2.35 * floorScale, `rgba(15, 118, 110, ${(0.28 * shipMix).toFixed(3)})`, 1.4, false);
        }

        // AR corner target brackets framing the cube's landing footprint on the floor
        const bSize = cubeHalf * 1.18;
        const tick = 0.28 * floorScale;
        const corners: [number, number][] = [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ];
        const lockedAlpha = lerp(0.45, 0.95, settle) * floorScale;
        ctx.strokeStyle = `rgba(15, 118, 110, ${lockedAlpha.toFixed(3)})`;
        ctx.lineWidth = 2;
        for (const [sx, sz] of corners) {
          const c = proj([sx * bSize, floorY, sz * bSize]);
          const tx = proj([sx * (bSize - tick), floorY, sz * bSize]);
          const tz = proj([sx * bSize, floorY, sz * (bSize - tick)]);
          ctx.beginPath();
          ctx.moveTo(tx.x, tx.y);
          ctx.lineTo(c.x, c.y);
          ctx.lineTo(tz.x, tz.y);
          ctx.stroke();
        }

        // Soft contact shadow projected directly onto the floor beneath the cube
        const shadowSpread = cubeHalf * lerp(1.32, 1.03, settle);
        const shadowAlpha = lerp(0.08, 0.26, settle) * floorScale;
        const s1 = proj([-shadowSpread, floorY, -shadowSpread]);
        const s2 = proj([shadowSpread, floorY, -shadowSpread]);
        const s3 = proj([shadowSpread, floorY, shadowSpread]);
        const s4 = proj([-shadowSpread, floorY, shadowSpread]);
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(s2.x, s2.y);
        ctx.lineTo(s3.x, s3.y);
        ctx.lineTo(s4.x, s4.y);
        ctx.closePath();
        ctx.fillStyle = `rgba(17, 21, 26, ${shadowAlpha.toFixed(3)})`;
        ctx.fill();

        // Drop guide verticals while cube is still hovering above the floor
        if (floatHeight > 0.02) {
          ctx.strokeStyle = `rgba(15, 118, 110, ${(0.35 * floorScale * (1 - settle)).toFixed(3)})`;
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1;
          for (const [sx, sz] of corners) {
            const topP = proj([sx * cubeHalf, baseY, sz * cubeHalf]);
            const botP = proj([sx * cubeHalf, floorY, sz * cubeHalf]);
            ctx.beginPath();
            ctx.moveTo(topP.x, topP.y);
            ctx.lineTo(botP.x, botP.y);
            ctx.stroke();
          }
          ctx.setLineDash([]);
        }
        ctx.restore();
      }

      // ================================================================
      // 2. THE GEOMETRY: FLAT PLANE -> EXTRUDING INTO FULL 3D CUBE
      // ================================================================
      const verts: Vec3[] = [
        [-cubeHalf, baseY, -cubeHalf], // 0: bottom back-left
        [cubeHalf, baseY, -cubeHalf],  // 1: bottom back-right
        [cubeHalf, baseY, cubeHalf],   // 2: bottom front-right
        [-cubeHalf, baseY, cubeHalf],  // 3: bottom front-left
        [-cubeHalf, topY, -cubeHalf],  // 4: top back-left
        [cubeHalf, topY, -cubeHalf],   // 5: top back-right
        [cubeHalf, topY, cubeHalf],    // 6: top front-right
        [-cubeHalf, topY, cubeHalf],   // 7: top front-left
      ];

      const projected = verts.map(proj);

      // Draw fine subdivision grid on the base plane (strongest during Model phase before full extrusion)
      if (extrude < 0.92 || styleRef.current !== "shaded") {
        const subAlpha = styleRef.current === "wireframe" ? 0.22 : 0.35 * (1 - extrude * 0.75);
        ctx.strokeStyle = `rgba(15, 118, 110, ${subAlpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        const divs = 4;
        for (let i = 1; i < divs; i++) {
          const u = -cubeHalf + (cubeHalf * 2 * i) / divs;
          const a = proj([u, topY, -cubeHalf]);
          const b = proj([u, topY, cubeHalf]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          const c = proj([-cubeHalf, topY, u]);
          const d = proj([cubeHalf, topY, u]);
          ctx.beginPath();
          ctx.moveTo(c.x, c.y);
          ctx.lineTo(d.x, d.y);
          ctx.stroke();
        }
      }

      // Define cube faces (outward counter-clockwise winding)
      const faces: { idx: [number, number, number, number]; tint: [number, number, number]; isTop?: boolean }[] = [
        { idx: [0, 1, 2, 3], tint: [185, 194, 202] },                  // bottom
        { idx: [4, 7, 6, 5], tint: [224, 232, 236], isTop: true },     // top
        { idx: [3, 2, 6, 7], tint: [198, 214, 222] },                  // front
        { idx: [1, 0, 4, 5], tint: [176, 192, 204] },                  // back
        { idx: [0, 3, 7, 4], tint: [184, 206, 212] },                  // left
        { idx: [2, 1, 5, 6], tint: [196, 208, 216] },                  // right
      ];

      // Directional studio key light
      const lightDir: Vec3 = [0.45, 0.78, 0.42];
      const lightLen = Math.hypot(lightDir[0], lightDir[1], lightDir[2]);
      const lx = lightDir[0] / lightLen;
      const ly = lightDir[1] / lightLen;
      const lz = lightDir[2] / lightLen;

      // Sort faces back-to-front by average rotated depth (painter's algorithm)
      const sortedFaces = faces
        .filter((f) => extrude > 0.015 || f.isTop)
        .map((f) => {
          const pts = f.idx.map((i) => projected[i]);
          const avgZ = (pts[0].z + pts[1].z + pts[2].z + pts[3].z) / 4;
          const rA = rotatePoint(verts[f.idx[0]], yaw, pitch);
          const rB = rotatePoint(verts[f.idx[1]], yaw, pitch);
          const rC = rotatePoint(verts[f.idx[2]], yaw, pitch);
          const n = faceNormal(rA, rB, rC);
          const ndotl = clamp(n[0] * lx + n[1] * ly + n[2] * lz, -0.3, 1);
          return { ...f, pts, avgZ, ndotl };
        })
        .sort((a, b) => a.avgZ - b.avgZ);

      const style = styleRef.current;

      for (const f of sortedFaces) {
        ctx.beginPath();
        ctx.moveTo(f.pts[0].x, f.pts[0].y);
        ctx.lineTo(f.pts[1].x, f.pts[1].y);
        ctx.lineTo(f.pts[2].x, f.pts[2].y);
        ctx.lineTo(f.pts[3].x, f.pts[3].y);
        ctx.closePath();

        if (style === "shaded") {
          const shade = 0.78 + f.ndotl * 0.28;
          // Blend subtle studio teal reflection as the object reaches Ship readiness
          const r = clamp(f.tint[0] * shade - shipMix * 8, 0, 255);
          const g = clamp(f.tint[1] * shade + shipMix * 5, 0, 255);
          const b = clamp(f.tint[2] * shade + shipMix * 6, 0, 255);
          const fillAlpha = f.isTop && extrude < 0.15 ? 0.55 + extrude * 2.5 : 0.88;
          ctx.fillStyle = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${fillAlpha.toFixed(3)})`;
          ctx.fill();
        } else if (style === "xray") {
          ctx.fillStyle = f.isTop ? "rgba(15, 118, 110, 0.2)" : "rgba(74, 168, 196, 0.12)";
          ctx.fill();
        }

        // Crisp architectural edges
        ctx.strokeStyle =
          style === "wireframe"
            ? "#0f766e"
            : f.isTop && extrude < 0.95
              ? "#0f766e"
              : "rgba(17, 21, 26, 0.84)";
        ctx.lineWidth = style === "wireframe" ? 1.5 : 1.35;
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      // Draw glowing corner vertex nodes during Model extrusion (fade cleanly into sleek studio finish)
      const vertexAlpha = style === "wireframe" ? 0.9 : clamp(1.15 - extrude * 0.85, 0.25, 1);
      const activeVerts = extrude < 0.02 ? projected.slice(4) : projected;
      for (const vp of activeVerts) {
        ctx.beginPath();
        ctx.arc(vp.x, vp.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(15, 118, 110, ${vertexAlpha.toFixed(3)})`;
        ctx.fill();
      }

      // Extrusion vector & live height caliper during Model phase
      if (p < 0.42) {
        const guideAlpha = clamp(1 - Math.max(0, (p - 0.30) / 0.12), 0, 1);
        const topCenter = proj([0, topY, 0]);
        const arrowTip = proj([0, topY + 0.52 + Math.sin(t * 3) * 0.04, 0]);
        ctx.strokeStyle = `rgba(15, 118, 110, ${(0.85 * guideAlpha).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(topCenter.x, topCenter.y);
        ctx.lineTo(arrowTip.x, arrowTip.y);
        ctx.stroke();

        // Arrowhead
        ctx.fillStyle = `rgba(15, 118, 110, ${(0.9 * guideAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(arrowTip.x, arrowTip.y, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Side height caliper readout
        const calBot = proj([cubeHalf + 0.34, baseY, cubeHalf]);
        const calTop = proj([cubeHalf + 0.34, topY, cubeHalf]);
        ctx.strokeStyle = `rgba(17, 21, 26, ${(0.45 * guideAlpha).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(calBot.x, calBot.y);
        ctx.lineTo(calTop.x, calTop.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(17, 21, 26, ${(0.75 * guideAlpha).toFixed(3)})`;
        ctx.font = "11px Geist, system-ui, sans-serif";
        ctx.fillText(`H ${(extrude * 1.0).toFixed(2)} m`, calTop.x + 8, (calBot.y + calTop.y) * 0.5 + 4);
      }

      // Report telemetry at ~20Hz so React HUD stays lightweight
      if (now - lastReport > 50 && telemetryRef.current) {
        lastReport = now;
        telemetryRef.current({
          phase,
          extrusion: extrude,
          floor: floorScale,
          elevation: floatHeight,
          yawDeg: Math.round(((yaw * 180) / Math.PI + 3600) % 360),
          pitchDeg: Math.round((pitch * 180) / Math.PI),
          interactive,
        });
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    };
  }, [progress]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D scroll animation: plane extruding into a cube, placing onto a floor, and rotating interactively"
      className="h-full w-full touch-pan-y select-none"
    />
  );
}
