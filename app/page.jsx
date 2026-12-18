import { ArrowRight, FileText, ExternalLink, MapPin, Github, Mail, Phone, MessageCircle, Linkedin } from 'lucide-react';
import Nav from '@/components/Nav';
import NeuralCanvas from '@/components/NeuralCanvas';
import HeroPhoto from '@/components/HeroPhoto';
import Counter from '@/components/Counter';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Tilt from '@/components/Tilt';
import Social from '@/components/Social';
import ContactForm from '@/components/ContactForm';
import { person, metrics, about, focus, projects, education, certs, awards, bring, nav } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero">
          <NeuralCanvas />
          <div className="wrap hero-in">
            <div className="hero-copy">
              <p className="role">{person.role} · {person.company}</p>
              <h1>Building intelligent systems that solve real-world problems.</h1>
              <p className="lead">
                I am <strong>{person.name}</strong>, an AI/ML Engineer with 2+ years of engineering experience, including internship,
                specializing in Machine Learning, Generative AI, RAG, Python and scalable AI-powered applications.
              </p>
              <div className="cta">
                <a href="#projects" className="btn primary">Explore my work <ArrowRight size={18} /></a>
                <a href={person.resume} target="_blank" rel="noopener noreferrer" className="btn lux"><FileText size={18} /> View my resume</a>
                <a href="#contact" className="btn ghost">Get in touch</a>
              </div>
              <Social />
              <p className="loc"><MapPin size={15} /> {person.location}</p>
            </div>
            <HeroPhoto />
          </div>
        </section>

        <section className="band" aria-label="Professional impact">
          <div className="wrap metrics">
            {metrics.map((m) => (
              <div className="metric" key={m.label}>
                <strong>{m.text ? m.text : <Counter value={m.value} suffix={m.suffix} />}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="sec">
          <div className="wrap split">
            <div>
              <h2>About me</h2>
              {about.map((p) => <p key={p} className="body">{p}</p>)}
            </div>
            <ul className="focus" aria-label="Focus areas">{focus.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </section>

        <section id="experience" className="sec alt">
          <div className="wrap">
            <h2>Experience</h2>
            <p className="sub">Both roles are at {person.company}, working on the Qubyt fintech platform.</p>
            <Experience />
          </div>
        </section>

        <section id="skills" className="sec">
          <div className="wrap">
            <h2>Technical skills</h2>
            <p className="sub">Grouped by what I use them for. Everything listed is from work or projects on my resume.</p>
            <Skills />
          </div>
        </section>

        <section id="projects" className="sec alt">
          <div className="wrap">
            <h2>Featured projects</h2>
            <p className="sub">Architecture diagrams below are conceptual illustrations of each project&apos;s data flow, not screenshots.</p>
            <div className="projects">
              {projects.map((p) => (
                <Tilt key={p.title} className="project">
                  <h3>{p.title}</h3>
                  <p className="body">{p.summary}</p>
                  <div className="arch" role="img" aria-label={`Architecture of ${p.title}: ${p.flow.map((f) => f[0]).join(', then ')}`}>
                    {p.flow.map(([a, b], i) => (
                      <div className="node" key={a}><b>{a}</b><span>{b}</span>{i < p.flow.length - 1 && <i className="arrow" aria-hidden="true" />}</div>
                    ))}
                  </div>
                  <h4>Key features</h4>
                  <ul className="feat">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <div className="stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                  <a className="btn ghost small" href={p.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> View on GitHub <ExternalLink size={14} /></a>
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" className="sec">
          <div className="wrap">
            <h2>Achievements and education</h2>
            <div className="awards">
              {awards.map((a) => (
                <div className="award" key={a.title}><strong>{a.big}</strong><h3>{a.title}</h3><p>{a.note}</p></div>
              ))}
            </div>
            <div className="edu">
              <div>
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <p className="muted">{education.years} · {education.score}</p>
              </div>
              <div>
                <h3>Certifications</h3>
                <ul className="certs">{certs.map(([n, o]) => <li key={n}><b>{n}</b><span>{o}</span></li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <h2>What I bring to your engineering team</h2>
            <div className="bring">
              {bring.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <section id="contact" className="sec">
          <div className="wrap split contact">
            <div>
              <h2>Let&apos;s build something intelligent together.</h2>
              <p className="body">Open to AI/ML and Generative AI engineering roles. The fastest way to reach me is email or WhatsApp.</p>
              <ul className="reach">
                <li><Mail size={18} /><a href={person.mailto}>{person.email}</a></li>
                <li><Phone size={18} /><a href={person.tel}>{person.phone}</a></li>
                <li><MessageCircle size={18} /><a href={person.whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a></li>
                <li><Linkedin size={18} /><a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile</a></li>
                <li><Github size={18} /><a href={person.github} target="_blank" rel="noopener noreferrer">github.com/Hruthik2004</a></li>
                <li><MapPin size={18} /><span>{person.location}</span></li>
              </ul>
              <div className="cta">
                <a className="btn primary" href={person.mailto}><Mail size={18} /> Email me</a>
                <a className="btn lux" href={person.resume} target="_blank" rel="noopener noreferrer"><FileText size={18} /> View my resume</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <strong>{person.name}</strong>
            <p>{person.role}, {person.company}</p>
            <p>{person.location}</p>
          </div>
          <nav aria-label="Footer"><a href="#top">Home</a>{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}<a href={person.resume} target="_blank" rel="noopener noreferrer">Resume</a></nav>
          <Social size={18} />
        </div>
        <p className="copy">© {new Date().getFullYear()} {person.name}</p>
      </footer>
    </>
  );
}
