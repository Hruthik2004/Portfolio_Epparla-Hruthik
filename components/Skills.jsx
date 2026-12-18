'use client';
import { useState } from 'react';
import { skills } from '@/lib/data';

export default function Skills() {
  const keys = Object.keys(skills);
  const [k, setK] = useState(keys[0]);
  return (
    <div className="skills">
      <div className="tabs" role="tablist" aria-label="Skill categories">
        {keys.map((c) => (
          <button key={c} role="tab" aria-selected={k === c} className={k === c ? 'tab on' : 'tab'} onClick={() => setK(c)}>{c}</button>
        ))}
      </div>
      <ul className="chips" role="tabpanel">
        {skills[k].map((s) => <li key={s}>{s}</li>)}
      </ul>
    </div>
  );
}
