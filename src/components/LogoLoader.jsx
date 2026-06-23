import { useEffect, useRef, useCallback } from 'react';

export default function LogoLoader({ duration = 4200, onFinish }) {
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);
  const stateRef  = useRef({});
  const brandRef  = useRef(null);
  const taglineRef= useRef(null);
  const codeRef   = useRef(null);

  const lerp    = (a, b, t) => a + (b - a) * t;
  const clamp   = (v, a, b) => Math.max(a, Math.min(b, v));
  const easeOut3 = t => 1 - Math.pow(1 - t, 3);
  const easeOut5 = t => 1 - Math.pow(1 - t, 5);

  const init = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx  = canvas.getContext('2d');
    const wrap = canvas.parentElement;
    const compactMedia = window.matchMedia('(max-width: 767px)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let DPR = 1;

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, compactMedia.matches ? 1.2 : 1.6);
      const W = wrap.clientWidth;
      const H = wrap.clientHeight;
      canvas.width  = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    const handleResize = () => { resize(); rebuild(); };
    window.addEventListener('resize', handleResize);

    const getWH = () => ({ W: wrap.clientWidth, H: wrap.clientHeight });

    // ── Roots ──────────────────────────────────────────────────────────────
    function makeRoots(cx, cy, W) {
      const sp = W * 0.36;
      return [
        { bx:-0.12, by:0.25, cx2:-0.30, cy2:0.55, ex:-0.26, ey:0.92, w:5.5, hue:140 },
        { bx: 0.15, by:0.22, cx2: 0.32, cy2:0.52, ex: 0.30, ey:0.88, w:5.0, hue:130 },
        { bx:-0.38, by:0.40, cx2:-0.58, cy2:0.65, ex:-0.68, ey:0.90, w:3.5, hue:150 },
        { bx: 0.42, by:0.38, cx2: 0.60, cy2:0.62, ex: 0.72, ey:0.88, w:3.2, hue:120 },
        { bx:-0.20, by:0.50, cx2:-0.16, cy2:0.74, ex:-0.08, ey:0.98, w:2.2, hue:145 },
        { bx: 0.22, by:0.46, cx2: 0.18, cy2:0.72, ex: 0.10, ey:0.98, w:2.2, hue:135 },
        { bx:-0.55, by:0.60, cx2:-0.70, cy2:0.78, ex:-0.82, ey:0.96, w:1.6, hue:155 },
        { bx: 0.58, by:0.58, cx2: 0.72, cy2:0.76, ex: 0.84, ey:0.95, w:1.5, hue:125 },
      ].map((r, i) => ({
        p1:  { x: cx,              y: cy },
        cp1: { x: cx + r.bx * sp,  y: cy + r.by  * sp },
        cp2: { x: cx + r.cx2 * sp, y: cy + r.cy2 * sp },
        p2:  { x: cx + r.ex * sp,  y: cy + r.ey  * sp },
        w: r.w, hue: r.hue, delay: i * 0.05, spores: [],
      }));
    }

    // ── Branches + Leaves ──────────────────────────────────────────────────
    function makeBranches(cx, cy, H, compact) {
      const trunkH = H * 0.46;
      const defs = [
        { t:0.32, angle:-58, len:88, level:2 },
        { t:0.35, angle: 62, len:84, level:2 },
        { t:0.50, angle:-52, len:74, level:1 },
        { t:0.53, angle: 56, len:70, level:1 },
        { t:0.65, angle:-46, len:60, level:1 },
        { t:0.68, angle: 50, len:56, level:1 },
        { t:0.78, angle:-40, len:44, level:0 },
        { t:0.81, angle: 44, len:40, level:0 },
        { t:0.90, angle:-28, len:28, level:0 },
        { t:0.92, angle: 32, len:25, level:0 },
        { t:0.96, angle:-15, len:18, level:0 },
        { t:0.97, angle: 18, len:16, level:0 },
      ];
      const branches = [], leaves = [];
      defs.forEach(b => {
        const sy   = cy - b.t * trunkH;
        const rad  = (b.angle * Math.PI) / 180;
        const ex   = cx + Math.cos(rad) * b.len;
        const droop = b.len * (0.08 + b.t * 0.12);
        const ey   = sy - Math.abs(Math.sin(rad)) * b.len * 0.85 + droop;
        const cpx  = lerp(cx, ex, 0.45) + Math.cos(rad + 1.0) * 8;
        const cpy  = lerp(sy, ey, 0.45) - b.len * 0.12;
        const w    = Math.max(0.6, 2.8 - b.t * 1.8);
        branches.push({ sx:cx, sy, ex, ey, cpx, cpy, w, delay:b.t*0.55, level:b.level });

        if (b.level === 2) {
          const sr  = rad - 0.5;
          const sl  = b.len * 0.52;
          const sex = ex + Math.cos(sr) * sl;
          const sey = ey - Math.abs(Math.sin(sr)) * sl * 0.9;
          branches.push({
            sx: ex, sy: ey,
            ex: sex, ey: sey,
            cpx: lerp(ex, sex, 0.5), cpy: lerp(ey, sey, 0.5) - sl * 0.1,
            w: Math.max(0.4, w * 0.5), delay: b.t * 0.55 + 0.06, level: 0,
          });
        }

        const leafBase = compact ? 3 : 5;
        const leafSpread = compact ? 4 : 7;
        const leafCount = leafBase + Math.floor(Math.random() * leafSpread) + b.level * (compact ? 2 : 3);
        for (let j = 0; j < leafCount; j++) {
          const lt = 0.35 + Math.random() * 0.65;
          leaves.push({
            x: lerp(cx, ex, lt) + (Math.random() - 0.5) * 18,
            y: lerp(sy, ey, lt) + (Math.random() - 0.5) * 14,
            r: 2.5 + Math.random() * 6,
            hue: 108 + Math.random() * 50,
            sat: 55 + Math.random() * 25,
            lit: 42 + Math.random() * 22,
            rot: Math.random() * Math.PI * 2,
            delay: b.t * 0.55 + lt * 0.18,
            alpha: 0.55 + Math.random() * 0.45,
            wobbleOff: Math.random() * Math.PI * 2,
            wobbleSpd: 0.6 + Math.random() * 0.8,
          });
        }
      });
      return { branches, leaves };
    }

    // ── Circuits ───────────────────────────────────────────────────────────
    function makeCircuits(cx, cy, H, compact) {
      const nodes = [
        { x:cx-95,  y:cy-180 }, { x:cx+85,  y:cy-165 },
        { x:cx-135, y:cy-88  }, { x:cx+125, y:cy-95  },
        { x:cx-62,  y:cy-245 }, { x:cx+58,  y:cy-255 },
        { x:cx,     y:cy-H*0.44 },
      ].slice(0, compact ? 5 : 7);
      const c = [];
      nodes.forEach((n, i) => {
        c.push({ type:'node', x:n.x, y:n.y, r:3.5+Math.random()*1.5, phase:Math.random()*Math.PI*2, idx:i });
        const lines = compact ? 1 + Math.floor(Math.random() * 2) : 2 + Math.floor(Math.random() * 3);
        for (let l = 0; l < lines; l++) {
          const ang  = Math.random() * Math.PI * 2;
          const len  = 18 + Math.random() * 50;
          const bend = Math.random() > 0.5;
          c.push({ type:'line', x1:n.x, y1:n.y,
            x2: n.x + Math.cos(ang) * len,
            y2: n.y + Math.sin(ang) * (bend ? 0.4 : 1) * len,
            endNode: Math.random() > 0.35 });
        }
      });
      return c;
    }

    // ── Bezier helpers ─────────────────────────────────────────────────────
    function bezPt(p1, cp1, cp2, p2, t) {
      const m = 1 - t;
      return {
        x: m*m*m*p1.x + 3*m*m*t*cp1.x + 3*m*t*t*cp2.x + t*t*t*p2.x,
        y: m*m*m*p1.y + 3*m*m*t*cp1.y + 3*m*t*t*cp2.y + t*t*t*p2.y,
      };
    }
    function drawBezierPartial(p1, cp1, cp2, p2, t) {
      const steps = Math.max(2, Math.ceil(50 * t));
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y);
      for (let i = 1; i <= steps; i++) {
        const pt = bezPt(p1, cp1, cp2, p2, (i / steps) * t);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
    }

    // ── Rebuild on resize ──────────────────────────────────────────────────
    function rebuild() {
      const { W, H } = getWH();
      const compact = W < 768;
      const cx = W / 2, cy = H * 0.68;
      stateRef.current = {
        cx, cy,
        roots:    makeRoots(cx, cy, W),
        bl:       makeBranches(cx, cy, H, compact),
        circuits: makeCircuits(cx, cy, H, compact),
        trunkH:   H * 0.46,
        spores:   [],
        revealed: false,
      };
    }
    rebuild();

    // ── Main frame ─────────────────────────────────────────────────────────
    let startTime = null;
    let lastFrame = 0;
    const effectiveDuration = reduceMotion ? 900 : (compactMedia.matches ? Math.min(duration, 3000) : duration);

    function frame(ts) {
      if (!startTime) startTime = ts;
      const frameInterval = compactMedia.matches ? 33 : 16;
      if (ts - lastFrame < frameInterval) {
        rafRef.current = requestAnimationFrame(frame);
        return;
      }
      lastFrame = ts;
      const elapsed = ts - startTime;
      const p = clamp(elapsed / effectiveDuration, 0, 1);
      const { W, H } = getWH();
      const compact = W < 768;
      const s = stateRef.current;
      const { cx, cy, roots, bl: { branches, leaves }, circuits, trunkH } = s;

      ctx.clearRect(0, 0, W, H);

      // ── Background
      const bg = ctx.createRadialGradient(cx, cy - trunkH * 0.5, 0, cx, cy - trunkH * 0.3, Math.max(W, H) * 0.9);
      bg.addColorStop(0, '#061410');
      bg.addColorStop(0.4, '#030b07');
      bg.addColorStop(1, '#010404');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // ground fog
      if (p > 0.08) {
        const fogA = clamp((p - 0.08) / 0.2, 0, 1) * 0.18;
        const fog  = ctx.createRadialGradient(cx, cy + 20, 0, cx, cy + 20, W * 0.65);
        fog.addColorStop(0, `rgba(30,120,70,${fogA})`);
        fog.addColorStop(0.5, `rgba(10,60,35,${fogA * 0.4})`);
        fog.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fog; ctx.fillRect(0, 0, W, H);
      }

      // ── ROOTS (0–0.28)
      const rootP = clamp(p / 0.28, 0, 1);
      roots.forEach((r, i) => {
        const rp = clamp((rootP - r.delay) / (1 - r.delay + 0.001), 0, 1);
        if (rp <= 0) return;
        const t = easeOut3(rp);

        // glow pass
        ctx.save();
        ctx.globalAlpha = t * 0.22;
        ctx.strokeStyle = `hsl(${r.hue},80%,62%)`;
        ctx.lineWidth   = r.w * 3.5;
        ctx.filter      = compact ? 'blur(4px)' : 'blur(8px)';
        ctx.lineCap     = 'round';
        drawBezierPartial(r.p1, r.cp1, r.cp2, r.p2, t);
        ctx.filter = 'none';
        ctx.restore();

        // main stroke
        ctx.save();
        const grad = ctx.createLinearGradient(r.p1.x, r.p1.y, r.p2.x, r.p2.y);
        grad.addColorStop(0,   `hsla(${r.hue},65%,48%,${0.9 * t})`);
        grad.addColorStop(0.6, `hsla(${r.hue},70%,40%,${0.75 * t})`);
        grad.addColorStop(1,   `hsla(${r.hue},60%,30%,${0.4 * t})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth   = r.w * (0.4 + 0.6 * t);
        ctx.lineCap     = 'round';
        drawBezierPartial(r.p1, r.cp1, r.cp2, r.p2, t);
        ctx.restore();

        // spore spawn
        if (Math.random() < (compact ? 0.07 : 0.18) * t) {
          const pt = bezPt(r.p1, r.cp1, r.cp2, r.p2, Math.random() * t);
          s.spores.push({ x:pt.x, y:pt.y, vx:(Math.random()-0.5)*0.8, vy:-0.4-Math.random()*0.7, alpha:0.9, r:1+Math.random()*1.2, hue:r.hue });
        }
      });

      // ── TRUNK (0.18–0.52)
      const trunkP = clamp((p - 0.18) / 0.34, 0, 1);
      if (trunkP > 0) {
        const tt   = easeOut5(trunkP);
        const curH = trunkH * tt;

        // ambient glow
        ctx.save();
        ctx.globalAlpha = tt * 0.18;
        ctx.filter      = compact ? 'blur(8px)' : 'blur(18px)';
        const tgg = ctx.createLinearGradient(cx, cy, cx, cy - curH);
        tgg.addColorStop(0, 'rgba(60,200,100,0.9)');
        tgg.addColorStop(1, 'rgba(30,160,80,0.3)');
        ctx.strokeStyle = tgg; ctx.lineWidth = 28;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - curH); ctx.stroke();
        ctx.filter = 'none';
        ctx.restore();

        // bark segments
        const segCount = 16;
        for (let i = 0; i < segCount; i++) {
          const frac  = i / segCount;
          if (frac > tt) break;
          const frac1 = Math.min((i + 1) / segCount, tt);
          const y0    = cy - frac  * trunkH;
          const y1    = cy - frac1 * trunkH;
          const w0    = lerp(13.5, 3.5, frac);
          const w1    = lerp(13.5, 3.5, frac1);
          const darkL = lerp(22, 14, frac);
          const litL  = lerp(35, 24, frac);
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx - w0, y0); ctx.lineTo(cx + w0, y0);
          ctx.lineTo(cx + w1, y1); ctx.lineTo(cx - w1, y1);
          ctx.closePath();
          const sg = ctx.createLinearGradient(cx - w0, 0, cx + w0, 0);
          sg.addColorStop(0,    `hsl(134,${50+i}%,${darkL}%)`);
          sg.addColorStop(0.35, `hsl(130,60%,${litL}%)`);
          sg.addColorStop(0.5,  `hsl(128,65%,${litL + 6}%)`);
          sg.addColorStop(0.65, `hsl(130,60%,${litL}%)`);
          sg.addColorStop(1,    `hsl(134,${50+i}%,${darkL}%)`);
          ctx.fillStyle   = sg;
          ctx.globalAlpha = 0.78 + frac * 0.15;
          ctx.fill();
          // crack lines
          if (i % 2 === 0 && frac < 0.7) {
            ctx.strokeStyle = 'rgba(10,40,22,0.35)';
            ctx.lineWidth   = 0.5;
            ctx.beginPath();
            const crackX = cx + (i % 4 === 0 ? -1 : 1) * (w0 * 0.3);
            ctx.moveTo(crackX, y0 + 1); ctx.lineTo(crackX + (i % 3 - 1) * 2, y1 - 1);
            ctx.stroke();
          }
          ctx.restore();
        }

        // data orbs
        (compact ? [0, 1] : [0, 1, 2, 3]).forEach(i => {
          const speed = 0.55 + i * 0.18;
          const flowT = (elapsed * 0.001 * speed * tt) % 1;
          const fy    = cy - flowT * curH;
          if (fy < cy && fy > cy - curH) {
            ctx.save();
            const col = i % 2 === 0 ? [0,255,140] : [80,210,255];
            ctx.beginPath();
            ctx.fillStyle   = `rgba(${col[0]},${col[1]},${col[2]},${0.85 * tt})`;
            ctx.shadowBlur  = compact ? 6 : 14;
            ctx.shadowColor = `rgba(${col[0]},${col[1]},${col[2]},0.8)`;
            ctx.arc(cx + (i - 1.5) * 2.5, fy, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        });
      }

      // ── BRANCHES (0.40–0.80)
      const branchP = clamp((p - 0.40) / 0.40, 0, 1);
      if (branchP > 0) {
        branches.forEach(b => {
          const d  = b.delay * 0.65;
          const bp = clamp((branchP - d) / (1 - d + 0.001), 0, 1);
          if (bp <= 0) return;
          const bt  = easeOut3(bp);
          const ex2 = lerp(b.sx, b.ex,  bt);
          const ey2 = lerp(b.sy, b.ey,  bt);
          const cpx2= lerp(b.sx, b.cpx, bt);
          const cpy2= lerp(b.sy, b.cpy, bt);

          ctx.save();
          ctx.globalAlpha = bt * 0.2;
          ctx.filter      = compact ? 'blur(2px)' : 'blur(5px)';
          ctx.strokeStyle = 'rgba(60,200,90,0.8)';
          ctx.lineWidth   = b.w * 2.5; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(b.sx, b.sy);
          ctx.quadraticCurveTo(cpx2, cpy2, ex2, ey2); ctx.stroke();
          ctx.filter = 'none';
          ctx.restore();

          ctx.save();
          const bg2 = ctx.createLinearGradient(b.sx, b.sy, ex2, ey2);
          bg2.addColorStop(0, `rgba(55,168,85,${0.85 * bt})`);
          bg2.addColorStop(1, `rgba(35,130,65,${0.55 * bt})`);
          ctx.strokeStyle = bg2; ctx.lineWidth = b.w; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(b.sx, b.sy);
          ctx.quadraticCurveTo(cpx2, cpy2, ex2, ey2); ctx.stroke();
          ctx.restore();
        });
      }

      // ── LEAVES + CIRCUITS (0.58–0.88)
      const bloomP = clamp((p - 0.58) / 0.30, 0, 1);
      if (bloomP > 0) {
        leaves.forEach((l, i) => {
          const d  = l.delay * 0.4;
          const lp = clamp((bloomP - d) / (1 - d + 0.001), 0, 1);
          if (lp <= 0) return;
          const ls     = easeOut5(lp);
          const wobble = Math.sin(elapsed * 0.001 * l.wobbleSpd + l.wobbleOff) * 0.06;
          ctx.save();
          ctx.translate(l.x, l.y);
          ctx.rotate(l.rot + wobble);
          ctx.scale(ls, ls);
          ctx.globalAlpha = l.alpha * ls;
          ctx.shadowBlur  = (compact ? 5 : 12) * ls;
          ctx.shadowColor = `hsla(${l.hue},80%,65%,0.5)`;
          const rw = l.r * (1 + wobble * 0.5), rh = l.r * 0.55;
          ctx.beginPath(); ctx.ellipse(0, 0, rw, rh, 0, 0, Math.PI * 2);
          const lgrad = ctx.createRadialGradient(0, -rh * 0.3, 0, 0, 0, rw);
          lgrad.addColorStop(0, `hsl(${l.hue + 8},${l.sat + 15}%,${l.lit + 18}%)`);
          lgrad.addColorStop(0.5, `hsl(${l.hue},${l.sat}%,${l.lit}%)`);
          lgrad.addColorStop(1,   `hsl(${l.hue - 8},${l.sat - 10}%,${l.lit - 10}%)`);
          ctx.fillStyle = lgrad; ctx.fill();
          ctx.globalAlpha = l.alpha * ls * 0.4;
          ctx.strokeStyle = `hsl(${l.hue - 5},55%,${l.lit - 15}%)`;
          ctx.lineWidth   = 0.4;
          ctx.beginPath(); ctx.moveTo(-rw * 0.7, 0); ctx.lineTo(rw * 0.7, 0); ctx.stroke();
          ctx.restore();
        });

        circuits.forEach((c, ci) => {
          const ea = easeOut3(bloomP);
          ctx.save();
          ctx.globalAlpha = ea * 0.88;
          if (c.type === 'node') {
            const pulse = 0.75 + Math.sin(elapsed * 0.003 + c.phase) * 0.25;
            const r2    = c.r * pulse * easeOut5(bloomP);
            ctx.shadowBlur  = compact ? 6 : 16;
            ctx.shadowColor = (ci % 3 === 0) ? '#00ff88' : '#00ccff';
            ctx.fillStyle   = (ci % 3 === 0) ? '#00e070' : (ci % 3 === 1) ? '#00b8f0' : '#88ff44';
            ctx.beginPath(); ctx.arc(c.x, c.y, r2, 0, Math.PI * 2); ctx.fill();
          } else {
            const t3 = easeOut3(bloomP);
            const mx = c.x1 + (c.x2 - c.x1) * 0.5;
            const x2 = lerp(c.x1, c.x2, t3), y2 = lerp(c.y1, c.y2, t3);
            const isGreen = ci % 2 === 0;
            ctx.strokeStyle = isGreen ? 'rgba(0,220,110,0.55)' : 'rgba(0,190,240,0.48)';
            ctx.lineWidth   = 0.75;
            ctx.shadowBlur  = compact ? 2 : 6;
            ctx.shadowColor = isGreen ? '#00ff88' : '#00ccff';
            ctx.beginPath();
            ctx.moveTo(c.x1, c.y1); ctx.lineTo(mx, c.y1); ctx.lineTo(mx, y2); ctx.lineTo(x2, y2);
            ctx.stroke();
            if (c.endNode && t3 > 0.75) {
              const sf = easeOut3((t3 - 0.75) / 0.25);
              ctx.beginPath();
              ctx.fillStyle   = isGreen ? '#00e070' : '#00b8f0';
              ctx.shadowBlur  = compact ? 4 : 10;
              ctx.arc(x2, y2, 2.5 * sf, 0, Math.PI * 2); ctx.fill();
            }
          }
          ctx.restore();
        });

        // floating binary bits
        for (let i = 0; i < (compact ? 4 : 10); i++) {
          const bt2 = ((elapsed * 0.00065 + i * 0.13) % 1);
          ctx.save();
          ctx.globalAlpha = bloomP * (1 - bt2 * bt2) * 0.7;
          const col = i % 3 === 0 ? '#00ff96' : i % 3 === 1 ? '#00ccff' : '#7fff44';
          ctx.fillStyle   = col;
          ctx.shadowBlur  = compact ? 3 : 8;
          ctx.shadowColor = col;
          ctx.font        = 'bold 9px "Courier New"';
          const side = i % 2 === 0 ? -1 : 1;
          ctx.fillText(i % 2 === 0 ? '1' : '0',
            cx + side * (28 + i * 11) * bt2,
            cy - 28 - bt2 * (H * 0.34 + i * 9));
          ctx.restore();
        }
      }

      // ── Spores
      s.spores = s.spores.filter(sp => {
        sp.x += sp.vx; sp.y += sp.vy; sp.vy *= 0.98; sp.alpha -= 0.022;
        if (sp.alpha <= 0) return false;
        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.beginPath();
        ctx.fillStyle   = `hsl(${sp.hue},90%,70%)`;
        ctx.shadowBlur  = compact ? 3 : 8;
        ctx.shadowColor = `hsl(${sp.hue},90%,70%)`;
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        return true;
      });

      // ── Crown aura
      if (p > 0.62) {
        const aP   = clamp((p - 0.62) / 0.28, 0, 1);
        const topY = cy - trunkH * easeOut5(clamp((p - 0.18) / 0.34, 0, 1));
        const ag   = ctx.createRadialGradient(cx, topY, 0, cx, topY, 90 * aP);
        ag.addColorStop(0,   `rgba(40,200,100,${0.22 * aP})`);
        ag.addColorStop(0.4, `rgba(20,140,70,${0.10 * aP})`);
        ag.addColorStop(1,   'rgba(0,0,0,0)');
        ctx.fillStyle = ag; ctx.beginPath(); ctx.arc(cx, topY, 90 * aP, 0, Math.PI * 2); ctx.fill();
      }

      // ── Vignette
      const vg = ctx.createRadialGradient(cx, H * 0.45, H * 0.1, cx, H * 0.45, Math.max(W, H) * 0.78);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.82)');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

      // ── Brand reveal at 72%
      if (p > 0.72 && !s.revealed) {
        s.revealed = true;
        if (brandRef.current)   { brandRef.current.style.opacity   = '1'; brandRef.current.style.transform   = 'translateY(0)'; }
        if (taglineRef.current) setTimeout(() => { taglineRef.current.style.opacity = '1'; }, compact ? 140 : 400);
        if (codeRef.current)    setTimeout(() => { codeRef.current.style.opacity    = '1'; }, compact ? 240 : 700);
      }

      if (p < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        if (onFinish) onFinish();
      }
    }

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [duration, onFinish]);

  useEffect(() => {
    const cleanup = init();
    return cleanup;
  }, [init]);

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 60,
        background: '#040d08',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Brand overlay */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', pointerEvents: 'none' }}>
        <h1
          ref={brandRef}
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 'clamp(22px, 4vw, 48px)',
            fontWeight: 700,
            letterSpacing: '0.22em',
            color: '#d8f0e4',
            textTransform: 'uppercase',
            textShadow: '0 0 60px rgba(60,200,110,0.35), 0 0 120px rgba(30,150,80,0.15)',
            margin: 0,
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'opacity 1.4s ease, transform 1.4s ease',
          }}
        >
          AcariquaraTech
        </h1>
        <p
          ref={taglineRef}
          style={{
            fontFamily: '"Courier New", monospace',
            fontSize: 'clamp(8px, 1.2vw, 12px)',
            letterSpacing: '0.4em',
            color: '#4db880',
            textTransform: 'uppercase',
            marginTop: 10,
            opacity: 0,
            transition: 'opacity 1s ease',
          }}
        >
          natureza · dados · inovação
        </p>
        <p
          ref={codeRef}
          style={{
            fontFamily: '"Courier New", monospace',
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#1d6e42',
            marginTop: 8,
            opacity: 0,
            transition: 'opacity 0.8s ease',
          }}
        >
         
        </p>
      </div>
    </div>
  );
}
