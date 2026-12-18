'use client';
import Image from 'next/image';
import { useRef } from 'react';

export default function HeroPhoto() {
  const ref = useRef(null);
  const move = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  };
  const leave = () => { ref.current.style.transform = ''; };
  return (
    <div className="photo-stage" onPointerMove={move} onPointerLeave={leave}>
      <div className="photo-glow" aria-hidden="true" />
      <div className="photo-frame" ref={ref}>
        <Image src="/hruthik.jpg" alt="Epparla Hruthik, AI/ML Engineer" width={800} height={800} priority sizes="(max-width: 900px) 70vw, 420px" />
      </div>
    </div>
  );
}
