'use client';
import { useEffect, useRef } from 'react';

// Lightweight 3D neural network drawn on a 2D canvas: nodes live in 3D space,
// rotate with the pointer, and link to near neighbours. No WebGL required.
export default function NeuralCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 760 || (navigator.deviceMemory && navigator.deviceMemory < 4);
    const N = small ? 38 : 84;
    const nodes = Array.from({ length: N }, () => {
      const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = 0.55 + Math.random() * 0.45;
      const s = Math.sqrt(1 - u * u);
      return { x: s * Math.cos(t) * r, y: u * r, z: s * Math.sin(t) * r, p: Math.random() * 6 };
    });
    let w = 0, h = 0, ax = 0, ay = 0, tx = 0, ty = 0, raf = 0, visible = true, time = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const b = canvas.getBoundingClientRect();
      w = b.width; h = b.height; canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      time += 0.004;
      ax += (tx - ax) * 0.04; ay += (ty - ay) * 0.04;
      const rot = reduce ? 0.6 : time + ay;
      const cy = Math.cos(rot), sy = Math.sin(rot), cx = Math.cos(ax * 0.5), sx = Math.sin(ax * 0.5);
      const R = Math.min(w * 0.5, h * 0.62), ox = w * (small ? 0.5 : 0.7), oy = h * 0.5;
      ctx.clearRect(0, 0, w, h);
      const pts = nodes.map((n) => {
        let x = n.x * cy - n.z * sy, z = n.x * sy + n.z * cy, y = n.y * cx - z * sx;
        z = n.y * sx + z * cx;
        const k = 1 / (1.9 - z * 0.7);
        return { sx: ox + x * R * k * 1.3, sy: oy + y * R * k * 1.3, z, k, p: n.p };
      });
      const maxD = (small ? 0.2 : 0.17) * Math.min(w, h) + 40;
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const dx = pts[i].sx - pts[j].sx, dy = pts[i].sy - pts[j].sy, d = Math.hypot(dx, dy);
        if (d < maxD) {
          const a = (1 - d / maxD) * 0.38 * ((pts[i].z + pts[j].z) / 2 + 1.4) / 2.4;
          ctx.strokeStyle = `rgba(80,160,255,${a})`; ctx.lineWidth = 0.8;
          ctx.beginPath(); ctx.moveTo(pts[i].sx, pts[i].sy); ctx.lineTo(pts[j].sx, pts[j].sy); ctx.stroke();
        }
      }
      pts.forEach((p) => {
        const pulse = reduce ? 1 : 0.75 + 0.25 * Math.sin(time * 8 + p.p);
        const r = (1.2 + p.k * 2.6) * pulse;
        ctx.fillStyle = p.z > 0.2 ? 'rgba(34,211,238,0.9)' : 'rgba(139,125,255,0.7)';
        ctx.beginPath(); ctx.arc(p.sx, p.sy, r, 0, 6.283); ctx.fill();
      });
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };
    const move = (e) => { tx = (e.clientY / window.innerHeight - 0.5) * 1.2; ty = (e.clientX / window.innerWidth - 0.5) * 0.9; };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) draw();
    });
    resize(); io.observe(canvas); draw();
    window.addEventListener('resize', resize); window.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}
