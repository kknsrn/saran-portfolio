import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { SectionTitle } from '../components/Reveal';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Hero';

const EMPTY = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: 'loading', text: '' });
    try {
      const body = { ...form };
      if (!body.website) delete body.website;
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || 'Something went wrong');
      setStatus({ state: 'success', text: data.message });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ state: 'error', text: `${err.message}. You can also email me directly.` });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section id="contact" className="section container">
      <SectionTitle index="05" kicker="what's next" title="Let's build something together." />
      <div className="contact-grid">
        <Reveal className="contact-info">
          <p className="lead">
            I&apos;m an <strong>immediate joiner</strong> looking for React / Full Stack (MERN) roles. Whether you have a role, a project or just want to say hi —
            my inbox is open.
          </p>
          <button className="email-card glass" onClick={copyEmail}>
            <MailIcon />
            <span className="mono">{PROFILE.email}</span>
            <span className="copy">{copied ? 'Copied ✓' : 'Copy'}</span>
          </button>
          <div className="contact-links">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost"><LinkedInIcon /> LinkedIn</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><GitHubIcon /> GitHub</a>
            <a href={PROFILE.resume} download className="btn btn-ghost">📄 Résumé</a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="contact-form glass" onSubmit={submit} noValidate={false}>
            <div className="row2">
              <label>Name<input value={form.name} onChange={set('name')} required minLength={2} maxLength={80} placeholder="Your name" /></label>
              <label>Email<input type="email" value={form.email} onChange={set('email')} required placeholder="you@company.com" /></label>
            </div>
            <label>Subject<input value={form.subject} onChange={set('subject')} maxLength={120} placeholder="Job opportunity / project / hello" /></label>
            <label>Message<textarea rows={5} value={form.message} onChange={set('message')} required minLength={10} maxLength={3000} placeholder="Tell me a bit about it…" /></label>
            {/* honeypot field — hidden from humans */}
            <input className="hp" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} aria-hidden="true" />
            <button className="btn btn-glow full" disabled={status.state === 'loading'}>
              {status.state === 'loading' ? 'Sending…' : 'Send message →'}
            </button>
            <AnimatePresence>
              {status.text && (
                <motion.p key={status.text} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`form-status ${status.state}`}>
                  {status.text}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
