'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav } from '@/lib/data';

export default function Nav() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const ids = nav.map((n) => n.toLowerCase());
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });
    const onScroll = () => {
      const d = document.documentElement;
      setProgress(d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight));
    };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  return (
    <header className="nav">
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="wrap nav-in">
        <a href="#top" className="logo" aria-label="Home"><span>EH</span></a>
        <nav className={open ? 'links open' : 'links'} aria-label="Main">
          <a href="#top" onClick={() => setOpen(false)}>Home</a>
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? 'on' : ''} onClick={() => setOpen(false)}>{n}</a>
          ))}
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
