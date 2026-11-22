"use client";

import { useEffect, useRef } from "react";

export default function ScrollObject3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = 0;
    let isRunning = true;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let baseScale = Math.min(width, height) * 0.16;

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      baseScale = Math.min(width, height) * 0.16;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track scroll with lerp for organic momentum
    let currentScroll = window.scrollY;
    let targetScroll = window.scrollY;

    const handleScroll = () => {
      targetScroll = window.scrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Track mouse for subtle parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / width - 0.5) * 2;
      targetMouseY = (e.clientY / height - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Golden ratio for Icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;

    const rawVertices: [number, number, number][] = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1]
    ];

    const icosaVertices = rawVertices.map(([x, y, z]) => {
      const len = Math.sqrt(x * x + y * y + z * z);
      return [x / len, y / len, z / len] as [number, number, number];
    });

    const edges: [number, number][] = [];
    for (let i = 0; i < icosaVertices.length; i++) {
      for (let j = i + 1; j < icosaVertices.length; j++) {
        const dx = icosaVertices[i][0] - icosaVertices[j][0];
        const dy = icosaVertices[i][1] - icosaVertices[j][1];
        const dz = icosaVertices[i][2] - icosaVertices[j][2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist > 0.95 && dist < 1.15) {
          edges.push([i, j]);
        }
      }
    }

    // Orbiting particles
    const particleCount = 42;
    const orbitParticles: {
      angle: number;
      speed: number;
      radius: number;
      inclination: number;
      size: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      orbitParticles.push({
        angle: (i / particleCount) * Math.PI * 2,
        speed: (0.0035 + (i % 7) * 0.0009) * (i % 2 === 0 ? 1 : -1),
        radius: 1.25 + ((i * 19) % 100) / 75,
        inclination: (((i * 31) % 100) / 100 - 0.5) * Math.PI,
        size: 1.3 + (i % 4) * 0.45
      });
    }

    const drawFrame = (timestamp: number) => {
      ctx.clearRect(0, 0, width, height);

      currentScroll += (targetScroll - currentScroll) * 0.08;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const docHeight =
        Math.max(document.body.scrollHeight, document.documentElement.scrollHeight) -
        window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentScroll / docHeight)) : 0;

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const primaryRgb = isLight ? "124, 58, 237" : "168, 85, 247";
      const secondaryRgb = isLight ? "79, 70, 229" : "192, 132, 252";
      const glowRgb = isLight ? "124, 58, 237" : "147, 51, 234";

      const isMobile = width < 768;
      let targetPosX: number;
      let targetPosY: number;
      let scaleMult: number;

      if (isMobile) {
        targetPosX = width * 0.5;
        targetPosY = height * (0.35 + Math.sin(progress * Math.PI * 2) * 0.15);
        scaleMult = 0.85 + Math.sin(progress * Math.PI * 3) * 0.15;
      } else if (progress < 0.25) {
        const t = progress / 0.25;
        targetPosX = width * (0.75 - t * 0.45);
        targetPosY = height * (0.46 + t * 0.08);
        scaleMult = 1.0 + t * 0.15;
      } else if (progress < 0.55) {
        const t = (progress - 0.25) / 0.3;
        targetPosX = width * (0.3 + t * 0.48);
        targetPosY = height * (0.54 - t * 0.06);
        scaleMult = 1.15 - t * 0.1;
      } else if (progress < 0.8) {
        const t = (progress - 0.55) / 0.25;
        targetPosX = width * (0.78 - t * 0.52);
        targetPosY = height * (0.48 + t * 0.06);
        scaleMult = 1.05 + t * 0.15;
      } else {
        const t = (progress - 0.8) / 0.2;
        targetPosX = width * (0.26 + t * 0.24);
        targetPosY = height * (0.54 - t * 0.04);
        scaleMult = 1.2 - t * 0.1;
      }

      const scrollRotationY = currentScroll * 0.0035;
      const scrollRotationX = currentScroll * 0.0022;
      const scrollRotationZ = Math.sin(currentScroll * 0.001) * 0.4;
      const baseAutoTime = prefersReducedMotion ? 0.5 : timestamp * 0.0007;

      const rotX = scrollRotationX + baseAutoTime * 0.4 + mouseY * 0.3;
      const rotY = scrollRotationY + baseAutoTime * 0.7 + mouseX * 0.4;
      const rotZ = scrollRotationZ + baseAutoTime * 0.2;

      const currentScale = baseScale * scaleMult;
      const focalLength = 550;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);

      const projected = icosaVertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY + vz * sinY;
        const y1 = vy;
        const z1 = -vx * sinY + vz * cosY;

        const x2 = x1;
        const y2 = y1 * cosX - z1 * sinX;
        const z2 = y1 * sinX + z1 * cosX;

        const x3 = x2 * cosZ - y2 * sinZ;
        const y3 = x2 * sinZ + y2 * cosZ;
        const z3 = z2;

        const pZ = z3 * currentScale;
        const scale = focalLength / (focalLength + pZ + currentScale * 1.5);

        return {
          x2d: targetPosX + x3 * currentScale * scale,
          y2d: targetPosY + y3 * currentScale * scale,
          z: pZ,
          scale
        };
      });

      const gradient = ctx.createRadialGradient(
        targetPosX,
        targetPosY,
        10,
        targetPosX,
        targetPosY,
        currentScale * 1.65
      );
      gradient.addColorStop(0, `rgba(${glowRgb}, ${isLight ? 0.09 : 0.14})`);
      gradient.addColorStop(0.6, `rgba(${primaryRgb}, ${isLight ? 0.03 : 0.06})`);
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(targetPosX, targetPosY, currentScale * 1.65, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < edges.length; i++) {
        const [idx1, idx2] = edges[i];
        const p1 = projected[idx1];
        const p2 = projected[idx2];

        const avgZ = (p1.z + p2.z) / 2;
        const depthAlpha = Math.max(0.12, Math.min(0.85, (avgZ + currentScale) / (currentScale * 2)));

        ctx.beginPath();
        ctx.moveTo(p1.x2d, p1.y2d);
        ctx.lineTo(p2.x2d, p2.y2d);
        ctx.lineWidth = Math.max(0.8, (p1.scale + p2.scale) * 1.1);
        ctx.strokeStyle = `rgba(${primaryRgb}, ${depthAlpha * (isLight ? 0.75 : 0.65)})`;
        ctx.stroke();
      }

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const vertexAlpha = Math.max(0.25, Math.min(0.95, (p.z + currentScale) / (currentScale * 2)));

        ctx.beginPath();
        ctx.arc(p.x2d, p.y2d, Math.max(2.2, 3.8 * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${secondaryRgb}, ${vertexAlpha})`;
        ctx.shadowBlur = isLight ? 6 : 10;
        ctx.shadowColor = `rgba(${glowRgb}, ${vertexAlpha})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (let i = 0; i < orbitParticles.length; i++) {
        const op = orbitParticles[i];
        if (!prefersReducedMotion) {
          op.angle += op.speed;
        }

        const orbitR = currentScale * op.radius;
        const ox = Math.cos(op.angle) * orbitR;
        const oy = Math.sin(op.angle) * Math.sin(op.inclination) * orbitR;
        const oz = Math.sin(op.angle) * Math.cos(op.inclination) * orbitR;

        const x1 = ox * cosY + oz * sinY;
        const y1 = oy;
        const z1 = -ox * sinY + oz * cosY;

        const x2 = x1;
        const y2 = y1 * cosX - z1 * sinX;
        const z2 = y1 * sinX + z1 * cosX;

        const x3 = x2 * cosZ - y2 * sinZ;
        const y3 = x2 * sinZ + y2 * cosZ;
        const z3 = z2;

        const scale = focalLength / (focalLength + z3 + currentScale * 1.5);
        const px = targetPosX + x3 * scale;
        const py = targetPosY + y3 * scale;

        const alpha = Math.max(0.15, Math.min(0.9, (z3 + currentScale * 1.5) / (currentScale * 3)));

        ctx.beginPath();
        ctx.arc(px, py, op.size * scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${secondaryRgb}, ${alpha * (isLight ? 0.8 : 0.95)})`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(${glowRgb}, ${alpha})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    };

    const render = (timestamp: number) => {
      if (!isRunning) return;
      drawFrame(timestamp);
      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
      } else if (!prefersReducedMotion) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      isRunning = false;
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.92
      }}
      aria-hidden="true"
    />
  );
}
