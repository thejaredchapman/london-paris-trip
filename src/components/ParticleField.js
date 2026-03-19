import React, { useRef, useEffect } from "react";

const PARTICLE_COUNT = 38;
const CONNECTION_THRESHOLD = 120;
const ANCHOR_COUNT = 3;
const CURSOR_INFLUENCE = 80;
const CURSOR_STRENGTH = 0.015;

export default function ParticleField() {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Detect low-end devices and cap framerate
    const cores = navigator.hardwareConcurrency || 4;
    const isLowEnd = cores <= 4;
    let lastFrame = 0;
    const minInterval = isLowEnd ? 1000 / 30 : 0; // 30fps cap on low-end

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(dpr, dpr);
    }
    resize();
    window.addEventListener("resize", resize);

    function handleMouseMove(e) {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    }
    window.addEventListener("mousemove", handleMouseMove);

    // Initialize particles
    const w = window.innerWidth;
    const h = window.innerHeight;
    particlesRef.current = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      baseR: i < ANCHOR_COUNT ? Math.random() * 2 + 3 : Math.random() * 2 + 1,
      r: 0,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.4 + 0.15,
      phase: Math.random() * Math.PI * 2,
      isAnchor: i < ANCHOR_COUNT,
    }));

    function getAccentColor() {
      const style = getComputedStyle(document.documentElement);
      return style.getPropertyValue("--accent").trim() || "#2b5797";
    }

    function hexToRgb(hex) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return { r, g, b };
    }

    function getTheme() {
      return document.documentElement.getAttribute("data-theme") || "dark";
    }

    function draw(timestamp) {
      // Frame rate limiting for low-end devices
      if (minInterval > 0 && timestamp - lastFrame < minInterval) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }
      lastFrame = timestamp;
      timeRef.current += 0.016;

      const cw = window.innerWidth;
      const ch = window.innerHeight;
      ctx.clearRect(0, 0, cw, ch);

      const accent = getAccentColor();
      const { r: cr, g: cg, b: cb } = hexToRgb(accent);
      const isLight = getTheme() === "light";
      const alphaScale = isLight ? 0.2 : 1;
      const lineAlphaScale = isLight ? 0.08 : 0.25;
      const mouse = mouseRef.current;
      const time = timeRef.current;

      const particles = particlesRef.current;

      // Update particles
      for (const p of particles) {
        // Breathing size oscillation
        const breathe = Math.sin(time * 1.5 + p.phase) * 0.3 + 1;
        p.r = p.baseR * breathe;

        // Anchor particles pulse slower and bigger
        if (p.isAnchor) {
          p.r = p.baseR * (Math.sin(time * 0.8 + p.phase) * 0.4 + 1.2);
        }

        // Cursor magnetism
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CURSOR_INFLUENCE && dist > 0) {
          const force = (CURSOR_INFLUENCE - dist) / CURSOR_INFLUENCE * CURSOR_STRENGTH;
          p.vx += dx / dist * force;
          p.vy += dy / dist * force;
        }

        // Dampen velocity
        p.vx *= 0.995;
        p.vy *= 0.995;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap around
        if (p.x < -10) p.x = cw + 10;
        if (p.x > cw + 10) p.x = -10;
        if (p.y < -10) p.y = ch + 10;
        if (p.y > ch + 10) p.y = -10;
      }

      // Draw connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_THRESHOLD) {
            const opacity = (1 - dist / CONNECTION_THRESHOLD) * lineAlphaScale;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${opacity})`;
            ctx.lineWidth = opacity > 0.1 ? 1 : 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

        if (p.isAnchor) {
          // Anchor particles get a glow
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
          gradient.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${p.alpha * alphaScale * 0.8})`);
          gradient.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
          ctx.fillStyle = gradient;
          ctx.fill();

          // Inner dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${p.alpha * alphaScale})`;
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${p.alpha * alphaScale})`;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    }

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
