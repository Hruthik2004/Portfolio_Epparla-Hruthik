'use client';
import { useRef } from 'react';

export default function Tilt({ children, className = '' }) {
  const ref = useRef(null);
  const move = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    ref.current.style.transform = `perspective(1000px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
  };
  return <article ref={ref} className={className} onPointerMove={move} onPointerLeave={() => (ref.current.style.transform = '')}>{children}</article>;
}
