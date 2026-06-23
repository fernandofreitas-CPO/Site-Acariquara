import { useRef, useEffect, useCallback } from 'react';

const PARTICLE_COUNT = 80;
const MOBILE_PARTICLE_COUNT = 34;
const CONNECTION_DISTANCE = 150;
const MOBILE_CONNECTION_DISTANCE = 105;
const MOUSE_RADIUS = 200;

export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef([]);
  const animFrameRef = useRef();

  const initParticles = useCallback((w, h, count) => {
    const particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
      });
    }
    return particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let w, h;
    let compact = window.innerWidth < 768;
    let lastFrame = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      compact = w < 768;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, compact ? 1.2 : 1.6);
      canvas.width = w * pixelRatio;
      canvas.height = h * pixelRatio;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (particlesRef.current.length === 0) {
        particlesRef.current = initParticles(w, h, compact ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT);
      } else if (compact && particlesRef.current.length > MOBILE_PARTICLE_COUNT) {
        particlesRef.current = particlesRef.current.slice(0, MOBILE_PARTICLE_COUNT);
      }
    };

    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = (ts = 0) => {
      const frameInterval = compact ? 33 : 16;
      if (ts - lastFrame < frameInterval) {
        animFrameRef.current = requestAnimationFrame(animate);
        return;
      }
      lastFrame = ts;
      ctx.clearRect(0, 0, w, h);
      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const connectionDistance = compact ? MOBILE_CONNECTION_DISTANCE : CONNECTION_DISTANCE;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }

        const dxm = mouse.x - p.x;
        const dym = mouse.y - p.y;
        const distMouse = Math.sqrt(dxm * dxm + dym * dym);
        const mouseProximity = distMouse < MOUSE_RADIUS ? 1 - distMouse / MOUSE_RADIUS : 0;

        // Draw particle
        const alpha = 0.3 + mouseProximity * 0.7;
        const glow = mouseProximity > 0.3;
        if (glow) {
          ctx.shadowBlur = 14;
          ctx.shadowColor = mouseProximity > 0.5
            ? 'rgba(127, 255, 0, 0.7)'
            : 'rgba(0, 229, 255, 0.6)';
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + mouseProximity * 2, 0, Math.PI * 2);
        ctx.fillStyle = mouseProximity > 0.4
          ? `rgba(127, 255, 0, ${alpha})`
          : `rgba(0, 180, 216, ${alpha})`;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDistance) {
            const lineAlpha = (1 - dist / connectionDistance) * (compact ? 0.1 : 0.15);
            const midX = (p.x + q.x) / 2;
            const midY = (p.y + q.y) / 2;
            const dxmid = mouse.x - midX;
            const dymid = mouse.y - midY;
            const midDist = Math.sqrt(dxmid * dxmid + dymid * dymid);
            const midProximity = midDist < MOUSE_RADIUS ? 1 - midDist / MOUSE_RADIUS : 0;

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = midProximity > 0
              ? `rgba(0, 229, 255, ${lineAlpha + midProximity * 0.5})`
              : `rgba(0, 180, 216, ${lineAlpha})`;
            ctx.lineWidth = 0.5 + midProximity * 1.5;
            ctx.stroke();
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [initParticles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ background: '#1A1F2E' }}
    />
  );
}
