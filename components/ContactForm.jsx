'use client';
import { useState } from 'react';
import { person } from '@/lib/data';

const FORM_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function ContactForm() {
  const [status, setStatus] = useState({ kind: 'idle', msg: '' });
  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = f.get('name'), email = f.get('email'), message = f.get('message');
    if (!FORM_ID) {
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `${person.mailto}?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${body}`;
      setStatus({ kind: 'info', msg: 'Your email app should open with the message ready. Press send there to deliver it.' });
      return;
    }
    setStatus({ kind: 'info', msg: 'Sending…' });
    try {
      const r = await fetch(`https://formspree.io/f/${FORM_ID}`, { method: 'POST', headers: { Accept: 'application/json' }, body: f });
      if (!r.ok) throw new Error();
      e.currentTarget.reset();
      setStatus({ kind: 'ok', msg: 'Message sent. I will reply to your email address.' });
    } catch {
      setStatus({ kind: 'err', msg: `The message did not send. Email me directly at ${person.email}.` });
    }
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button className="btn primary" type="submit">Send message</button>
      <p className={`status ${status.kind}`} role="status" aria-live="polite">{status.msg}</p>
    </form>
  );
}
