import React, { useEffect, useRef, useState } from 'react';

interface AmbientPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  kind: 'white-petal' | 'baby-spark' | 'gold-mote';
  angle: number;
  spin: number;
  depth: number;
}

interface FloatingBalloon {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  swayPhase: number;
  swaySpeed: number;
  palette: 'baby-blue' | 'royal-sky' | 'pearl-white';
  life: number;
  maxLife: number;
  isCursorSpawn: boolean;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  life: number;
  decay: number;
  tone: 'baby-blue' | 'white';
  rotation: number;
  spin: number;
}

export const AtmosphereCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);
  const cursorCoreRef = useRef<HTMLDivElement | null>(null);
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    setHasFinePointer(finePointer && !prefersReduced);

    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768 || !finePointer;
    const petalCount = isMobile ? 14 : 32;
    const ambientBalloonCount = isMobile ? 5 : 10;

    const pickKind = (index: number): AmbientPetal['kind'] => {
      if (index % 3 === 0) return 'gold-mote';
      if (index % 3 === 1) return 'white-petal';
      return 'baby-spark';
    };

    const petals: AmbientPetal[] = Array.from({ length: petalCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.14 - Math.random() * 0.28,
      size: 2.2 + Math.random() * 4,
      alpha: 0.3 + Math.random() * 0.45,
      kind: pickKind(idx),
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.015,
      depth: 0.65 + Math.random() * 0.75,
    }));

    const palettes: FloatingBalloon['palette'][] = ['baby-blue', 'pearl-white', 'royal-sky'];

    const balloons: FloatingBalloon[] = Array.from({ length: ambientBalloonCount }, (_, i) => ({
      x: Math.random() * width,
      y: height + Math.random() * height * 0.6,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(0.35 + Math.random() * 0.42),
      radius: isMobile ? 13 + Math.random() * 7 : 15 + Math.random() * 10,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.015 + Math.random() * 0.014,
      palette: palettes[i % palettes.length],
      life: 1,
      maxLife: 1,
      isCursorSpawn: false,
    }));

    const smokePuffs: SmokePuff[] = [];
    let targetX = -200;
    let targetY = -200;
    let ringX = -200;
    let ringY = -200;
    let glowX = -200;
    let glowY = -200;
    let lastSpawnX = -200;
    let lastSpawnY = -200;
    let moveCounter = 0;
    let isPointerInside = false;

    const spawnSmokeAndBalloons = (x: number, y: number, dx: number, dy: number) => {
      if (smokePuffs.length > 72) {
        smokePuffs.splice(0, 6);
      }

      for (let i = 0; i < 2; i++) {
        smokePuffs.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: dx * 0.05 + (Math.random() - 0.5) * 0.42,
          vy: dy * 0.05 - 0.38 - Math.random() * 0.46,
          radius: 10 + Math.random() * 7,
          maxRadius: 36 + Math.random() * 22,
          life: 1,
          decay: 0.02 + Math.random() * 0.012,
          tone: i % 2 === 0 ? 'baby-blue' : 'white',
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.02,
        });
      }

      moveCounter += 1;
      if (moveCounter % 10 === 0 && balloons.length < 24) {
        balloons.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y - 4,
          vx: (Math.random() - 0.5) * 0.42,
          vy: -(0.92 + Math.random() * 0.6),
          radius: 9 + Math.random() * 6,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.04,
          palette: palettes[moveCounter % palettes.length],
          life: 1,
          maxLife: 1,
          isCursorSpawn: true,
        });
      }
    };

    const drawBalloon = (b: FloatingBalloon) => {
      const alpha = b.isCursorSpawn ? Math.max(0, b.life * 0.85) : 0.7;
      if (alpha <= 0.01) return;

      const rx = b.radius * 0.84;
      const ry = b.radius * 1.08;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.globalAlpha = alpha;

      ctx.beginPath();
      ctx.moveTo(0, ry + 2);
      ctx.quadraticCurveTo(
        Math.sin(b.swayPhase) * 6,
        ry + b.radius * 0.85,
        Math.sin(b.swayPhase + 1) * 4,
        ry + b.radius * 1.7
      );
      ctx.strokeStyle =
        b.palette === 'pearl-white' ? 'rgba(22, 85, 188, 0.32)' : 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const grad = ctx.createRadialGradient(-rx * 0.32, -ry * 0.32, rx * 0.12, 0, 0, ry * 1.1);
      if (b.palette === 'baby-blue') {
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.35, '#9BD0FF');
        grad.addColorStop(1, '#4A96F5');
      } else if (b.palette === 'royal-sky') {
        grad.addColorStop(0, '#EBF5FF');
        grad.addColorStop(0.38, '#4E98F5');
        grad.addColorStop(1, '#1655BC');
      } else {
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.65, '#F2F8FF');
        grad.addColorStop(1, '#C9E3FF');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-2.5, ry + 2.5);
      ctx.lineTo(2.5, ry + 2.5);
      ctx.lineTo(0, ry - 0.5);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.ellipse(-rx * 0.35, -ry * 0.36, rx * 0.18, ry * 0.28, -0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      isPointerInside = true;
      const dx = e.clientX - targetX;
      const dy = e.clientY - targetY;
      targetX = e.clientX;
      targetY = e.clientY;

      const dist = Math.hypot(e.clientX - lastSpawnX, e.clientY - lastSpawnY);
      if (dist > 10) {
        spawnSmokeAndBalloons(e.clientX, e.clientY, dx, dy);
        lastSpawnX = e.clientX;
        lastSpawnY = e.clientY;
      }
    };

    const onPointerLeave = () => {
      isPointerInside = false;
    };

    window.addEventListener('resize', onResize, { passive: true });
    if (finePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    const render = () => {
      if (document.hidden) {
        animId = window.requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (finePointer && cursorRingRef.current && cursorCoreRef.current && cursorGlowRef.current) {
        ringX += (targetX - ringX) * 0.18;
        ringY += (targetY - ringY) * 0.18;
        glowX += (targetX - glowX) * 0.1;
        glowY += (targetY - glowY) * 0.1;
        const opacity = isPointerInside ? '1' : '0';
        cursorRingRef.current.style.opacity = opacity;
        cursorCoreRef.current.style.opacity = opacity;
        cursorGlowRef.current.style.opacity = isPointerInside ? '0.85' : '0';
        cursorRingRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
        cursorCoreRef.current.style.transform = `translate3d(${targetX - 4}px, ${targetY - 4}px, 0)`;
        cursorGlowRef.current.style.transform = `translate3d(${glowX - 96}px, ${glowY - 96}px, 0)`;
      }

      // Gentle floating lotus petals, baby sparks & warm golden motes (with subtle desktop cursor scatter)
      for (const p of petals) {
        p.x += (p.vx + Math.sin(p.angle) * 0.12) * p.depth;
        p.y += p.vy * p.depth;
        p.angle += p.spin;

        if (finePointer && isPointerInside) {
          const dx = p.x - targetX;
          const dy = p.y - targetY;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 110) {
            const push = ((110 - dist) / 110) * 0.55;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }
        }

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;
        if (p.kind === 'white-petal') {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.58, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'gold-mote') {
          ctx.fillStyle = '#F5D77F';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.52, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#7EC0FF';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.58, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (finePointer) {
        for (let i = smokePuffs.length - 1; i >= 0; i--) {
          const s = smokePuffs[i];
          s.x += s.vx + Math.sin(s.rotation) * 0.22;
          s.y += s.vy;
          s.vx *= 0.985;
          s.vy *= 0.99;
          s.rotation += s.spin;
          s.radius += (s.maxRadius - s.radius) * 0.05;
          s.life -= s.decay;

          if (s.life <= 0) {
            smokePuffs.splice(i, 1);
            continue;
          }

          const fade = s.life * s.life;
          const grad = ctx.createRadialGradient(s.x, s.y, s.radius * 0.08, s.x, s.y, s.radius);
          if (s.tone === 'baby-blue') {
            grad.addColorStop(0, `rgba(115, 186, 255, ${0.35 * fade})`);
            grad.addColorStop(0.55, `rgba(173, 217, 255, ${0.16 * fade})`);
            grad.addColorStop(1, 'rgba(115, 186, 255, 0)');
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${0.62 * fade})`);
            grad.addColorStop(0.55, `rgba(235, 246, 255, ${0.26 * fade})`);
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          }

          ctx.save();
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.swayPhase += b.swaySpeed;
        b.x += b.vx + Math.sin(b.swayPhase) * 0.35;
        b.y += b.vy;

        if (b.isCursorSpawn) {
          b.life -= 0.009;
          if (b.life <= 0 || b.y < -60) {
            balloons.splice(i, 1);
            continue;
          }
        } else if (b.y < -b.radius * 3) {
          b.y = height + b.radius * 3;
          b.x = Math.random() * width;
        }

        drawBalloon(b);
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      if (finePointer) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      />
      {hasFinePointer && (
        <>
          {/* Soft cursor-following golden ambient aura */}
          <div
            ref={cursorGlowRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-40 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(245,227,163,0.22)_0%,rgba(126,192,255,0.1)_48%,transparent_72%)] blur-xl transition-opacity duration-300 opacity-0"
          />
          <div
            ref={cursorRingRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-50 h-9 w-9 rounded-full border border-[#D4AF37]/65 bg-white/30 shadow-[0_0_18px_rgba(229,195,88,0.4)] backdrop-blur-[1px] transition-opacity duration-200 opacity-0"
          />
          <div
            ref={cursorCoreRef}
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 z-50 h-2 w-2 rounded-full bg-white ring-2 ring-[#1E6AE0] shadow-[0_0_10px_rgba(255,255,255,0.95)] transition-opacity duration-200 opacity-0"
          />
        </>
      )}
    </>
  );
};
