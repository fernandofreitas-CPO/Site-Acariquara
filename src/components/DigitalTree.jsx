import { useEffect, useRef } from 'react';

// Branch node definition for the tree structure
const TRUNK_X = 0.5;
const TRUNK_BOTTOM = 1.05;
const TRUNK_TOP = 0.38;

// Tree branches (normalized 0-1 coords)
const branches = [
  // Main trunk
  { x1: 0.5, y1: 1.05, x2: 0.5, y2: 0.38, width: 18, alpha: 1 },
  // Left main
  { x1: 0.5, y1: 0.52, x2: 0.2, y2: 0.12, width: 10, alpha: 0.95 },
  { x1: 0.5, y1: 0.52, x2: 0.32, y2: 0.06, width: 8, alpha: 0.9 },
  // Right main
  { x1: 0.5, y1: 0.52, x2: 0.8, y2: 0.12, width: 10, alpha: 0.95 },
  { x1: 0.5, y1: 0.52, x2: 0.68, y2: 0.06, width: 8, alpha: 0.9 },
  // Center top
  { x1: 0.5, y1: 0.38, x2: 0.5, y2: 0.0, width: 7, alpha: 0.85 },
  // Sub-left
  { x1: 0.2, y1: 0.12, x2: 0.08, y2: -0.05, width: 5, alpha: 0.8 },
  { x1: 0.2, y1: 0.12, x2: 0.14, y2: -0.06, width: 4, alpha: 0.75 },
  // Sub-right
  { x1: 0.8, y1: 0.12, x2: 0.92, y2: -0.05, width: 5, alpha: 0.8 },
  { x1: 0.8, y1: 0.12, x2: 0.86, y2: -0.06, width: 4, alpha: 0.75 },
  // Extra branches
  { x1: 0.32, y1: 0.06, x2: 0.24, y2: -0.08, width: 3, alpha: 0.7 },
  { x1: 0.68, y1: 0.06, x2: 0.76, y2: -0.08, width: 3, alpha: 0.7 },
];

// Root paths spreading from the bottom
const roots = [
  { x1: 0.5, y1: 1.0, x2: 0.08, y2: 1.18, width: 9, alpha: 0.9 },
  { x1: 0.5, y1: 1.0, x2: 0.22, y2: 1.22, width: 7, alpha: 0.85 },
  { x1: 0.5, y1: 1.0, x2: 0.36, y2: 1.25, width: 6, alpha: 0.8 },
  { x1: 0.5, y1: 1.0, x2: 0.62, y2: 1.24, width: 6, alpha: 0.8 },
  { x1: 0.5, y1: 1.0, x2: 0.76, y2: 1.21, width: 7, alpha: 0.85 },
  { x1: 0.5, y1: 1.0, x2: 0.92, y2: 1.17, width: 9, alpha: 0.9 },
  // Sub-roots
  { x1: 0.08, y1: 1.18, x2: 0.0, y2: 1.28, width: 4, alpha: 0.65 },
  { x1: 0.22, y1: 1.22, x2: 0.12, y2: 1.32, width: 3, alpha: 0.6 },
  { x1: 0.92, y1: 1.17, x2: 1.0, y2: 1.27, width: 4, alpha: 0.65 },
  { x1: 0.76, y1: 1.21, x2: 0.86, y2: 1.31, width: 3, alpha: 0.6 },
];

// Particles flowing along the branches
class Particle {
  constructor(canvas) {
    this.reset(canvas);
  }
  reset(canvas) {
    // Start near trunk center
    this.x = canvas.width * 0.5 + (Math.random() - 0.5) * 24;
    this.y = canvas.height * 0.75 + Math.random() * 88;
    // Pick a random branch direction
    const allPaths = [...branches, ...roots];
    this.path = allPaths[Math.floor(Math.random() * allPaths.length)];
    this.progress = Math.random();
    this.speed = 0.0025 + Math.random() * 0.0065;
    this.size = 1.2 + Math.random() * 2;
    this.isCyan = Math.random() > 0.45;
    this.alpha = 0.55 + Math.random() * 0.45;
    this.glow = Math.random() > 0.55;
    this.twist = Math.random() * Math.PI * 2;
    this.drift = (Math.random() - 0.5) * 0.25;
    this.canvas = canvas;
  }
  update() {
    this.progress += this.speed * (0.95 + 0.1 * Math.sin(Date.now() * 0.002 + this.twist));
    if (this.progress >= 1) this.reset(this.canvas);
  }
  draw(ctx) {
    const p = this.path;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const sway = Math.sin(this.progress * Math.PI * 2 + Date.now() * 0.001) * 3.5;
    const x = (p.x1 + (p.x2 - p.x1) * this.progress) * w + sway + this.drift * 12;
    const y = (p.y1 + (p.y2 - p.y1) * this.progress) * h;
    const color = this.isCyan ? '0,229,255' : '127,255,0';
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    if (this.glow) {
      ctx.shadowBlur = 18;
      ctx.shadowColor = this.isCyan ? '#00E5FF' : '#7FFF00';
    }
    ctx.globalAlpha = this.alpha * (0.45 + 0.45 * Math.sin(Date.now() * 0.004 + this.progress * 12));
    ctx.fillStyle = `rgba(${color},1)`;
    ctx.beginPath();
    ctx.arc(x, y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.globalCompositeOperation = 'source-over';
  }
}

export default function DigitalTree({ logoUrl }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const frameRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    if (logoUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = logoUrl;
      img.onload = () => { logoRef.current = img; };
    }
  }, [logoUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * pixelRatio;
      canvas.height = canvas.offsetHeight * pixelRatio;
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      // Re-init particles for a smoother, faster animation
      particlesRef.current = Array.from({ length: 54 }, () => new Particle({
        width: canvas.offsetWidth,
        height: canvas.offsetHeight,
      }));
    };
    resize();
    window.addEventListener('resize', resize);

    const drawBranch = (path, time) => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const x1 = path.x1 * w, y1 = path.y1 * h;
      const x2 = path.x2 * w, y2 = path.y2 * h;
      const isRoot = roots.includes(path);
      const pulse = 0.72 + 0.28 * Math.sin(time * 0.0012 + path.x1 * 12 + (isRoot ? 0.8 : 0));
      const accent = isRoot ? '255,98,98' : '127,255,0';
      const mainColor = isRoot ? '255,160,160' : '0,229,255';
      const glowColor = isRoot ? '#FF5A6A' : '#00E5FF';

      // Soft glow base
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(${isRoot ? '120,25,25' : '0,180,216'},${0.12 * pulse * path.alpha})`;
      ctx.lineWidth = path.width * 3.6;
      ctx.lineCap = 'round';
      ctx.shadowBlur = isRoot ? 24 : 38;
      ctx.shadowColor = isRoot ? '#912E33' : '#00B4D8';
      ctx.stroke();
      ctx.restore();

      // Secondary glow
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(${accent},${0.22 * pulse * path.alpha})`;
      ctx.lineWidth = path.width * 1.5;
      ctx.lineCap = 'round';
      ctx.shadowBlur = 18;
      ctx.shadowColor = glowColor;
      ctx.stroke();
      ctx.restore();

      // Core line
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(${mainColor},${0.65 * pulse * path.alpha})`;
      ctx.lineWidth = path.width * (isRoot ? 0.55 : 0.42);
      ctx.lineCap = 'round';
      ctx.shadowBlur = 10;
      ctx.shadowColor = glowColor;
      ctx.stroke();
      ctx.restore();

      // Neon accent edge
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = `rgba(${accent},${0.22 * pulse * path.alpha})`;
      ctx.lineWidth = path.width * 0.18;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.restore();

      if (isRoot) {
        const progress = (Math.sin(time * 0.002 + path.x1 * 5) + 1) / 2;
        const pulseX = x1 + (x2 - x1) * progress;
        const pulseY = y1 + (y2 - y1) * progress;
        ctx.save();
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, path.width * 0.9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,120,120,${0.55 + 0.25 * Math.sin(time * 0.007)})`;
        ctx.shadowBlur = 18;
        ctx.shadowColor = '#FF758F';
        ctx.fill();
        ctx.restore();
      }
    };

    const drawLogo = (time) => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const r = Math.min(w, h) * 0.11;
      const angle = time * 0.0012;
      const cosA = Math.cos(angle);
      const widthScale = 0.3 + 0.7 * Math.abs(cosA);
      const glow = 0.92 + 0.06 * Math.sin(time * 0.0024);
      const edgeAlpha = 0.18 + 0.1 * Math.abs(cosA);
      const backFace = cosA < 0;

      // Outer glow ring
      ctx.save();
      const grad = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 2.4);
      grad.addColorStop(0, `rgba(0,229,255,${0.22 * glow})`);
      grad.addColorStop(0.4, `rgba(127,255,0,${0.12 * glow})`);
      grad.addColorStop(0.85, `rgba(255,255,255,0.02)`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Coin body
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(widthScale, 1);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fillStyle = backFace ? `rgba(18, 18, 27, 0.95)` : `rgba(10, 20, 35, 0.95)`;
      ctx.shadowBlur = 18 * glow;
      ctx.shadowColor = '#00E5FF';
      ctx.fill();
      ctx.restore();

      if (logoRef.current) {
        // Draw logo on both faces but adjust shading for back face
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(widthScale, 1);

        // backFace shading overlay
        if (backFace) {
          // Back face: render the exact logo clipped to the coin circle
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2);
          ctx.clip();
          // Draw the same image as front but slightly dimmed to suggest shading
          ctx.globalAlpha = 0.92;
          ctx.drawImage(logoRef.current, -r * 0.94, -r * 0.94, r * 1.88, r * 1.88);
          // subtle dark overlay for back-face shading
          ctx.fillStyle = 'rgba(2,6,10,0.18)';
          ctx.fill();
          // inner rim highlight
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(255,255,255,0.03)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
          ctx.restore();
        } else {
          // front face: draw logo normally with specular highlight
          ctx.save();
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(logoRef.current, -r * 0.94, -r * 0.94, r * 1.88, r * 1.88);

          // specular highlight
          const spec = ctx.createLinearGradient(-r, -r, r, -r * 0.2);
          spec.addColorStop(0, 'rgba(255,255,255,0.14)');
          spec.addColorStop(0.5, 'rgba(255,255,255,0.06)');
          spec.addColorStop(1, 'rgba(255,255,255,0.0)');
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = spec;
          ctx.beginPath();
          ctx.ellipse(-r * 0.12, -r * 0.32, r * 0.7, r * 0.26, -0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalCompositeOperation = 'source-over';
          ctx.restore();
        }

        ctx.restore();
      }

      // Coin rim edge
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, (r + 4) * widthScale, r + 4, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,255,255,${edgeAlpha * glow})`;
      ctx.lineWidth = 3.2;
      ctx.shadowBlur = 14 * glow;
      ctx.shadowColor = '#E7F7FF';
      ctx.stroke();
      ctx.restore();

      // Moving edge detail
      ctx.save();
      ctx.beginPath();
      ctx.setLineDash([6, 18]);
      ctx.lineDashOffset = -(time * 0.03);
      ctx.strokeStyle = `rgba(255,255,255,${0.18 * glow})`;
      ctx.lineWidth = 1.8;
      ctx.ellipse(cx, cy, (r + 1.8) * widthScale, r + 1.8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Neon halo ring
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, (r + 8.4) * widthScale, r + 8.4, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(127,255,0,${0.28 * glow})`;
      ctx.lineWidth = 1.4;
      ctx.shadowBlur = 14;
      ctx.shadowColor = '#7FFF00';
      ctx.stroke();
      ctx.restore();
    };

    const drawRootPulse = (path, time) => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const x1 = path.x1 * w;
      const y1 = path.y1 * h;
      const x2 = path.x2 * w;
      const y2 = path.y2 * h;
      const progress = ((time * 0.0013 + path.x1 * 1.4) % 1);
      const px = x1 + (x2 - x1) * progress;
      const py = y1 + (y2 - y1) * progress;
      const pulseSize = 2.6 + 2.2 * Math.sin(time * 0.006 + path.x1 * 4);
      const alpha = 0.45 + 0.35 * Math.sin(time * 0.008 + path.x1 * 5);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      ctx.arc(px, py, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,120,120,${alpha})`;
      ctx.shadowBlur = 16;
      ctx.shadowColor = '#FF9CA8';
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      const time = Date.now();
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.clearRect(0, 0, w, h);

      // Draw all branches and roots
      [...branches, ...roots].forEach(b => drawBranch(b, time));

      // Pulse flow along the roots
      roots.forEach((root) => drawRootPulse(root, time));

      // Update and draw particles
      const fakeCanvas = { width: w, height: h };
      particlesRef.current.forEach(p => {
        p.canvas = fakeCanvas;
        p.update();
        p.draw(ctx);
      });

      // Draw logo
      drawLogo(time);

      frameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.92 }}
    />
  );
}