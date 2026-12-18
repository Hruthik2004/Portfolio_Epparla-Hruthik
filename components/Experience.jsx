'use client';
import { useState } from 'react';
import { experience } from '@/lib/data';

export default function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="timeline">
      {experience.map((r, i) => {
        const isOpen = open === i;
        return (
          <li key={r.title} className={isOpen ? 'tl open' : 'tl'}>
            <span className={r.current ? 'dot live' : 'dot'} aria-hidden="true" />
            <button className="tl-head" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`role-${i}`}>
              <span className="tl-title">{r.title}</span>
              <span className="tl-meta">Codeon Technologies Private Limited, Tirupati · {r.period}</span>
            </button>
            <div id={`role-${i}`} className="tl-body" hidden={!isOpen}>
              <ul>{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
