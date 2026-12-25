import { FormEvent, useRef, useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioConfig, SocialLink } from '../config/portfolioConfig';
import { useSectionReveal } from '../animations/gsapSetup';

function getSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'email':
      return <Mail className="h-4 w-4 text-violet-300" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4 text-sky-300" />;
    case 'github':
      return <Github className="h-4 w-4 text-purple-300" />;
    case 'resume':
      return <FileText className="h-4 w-4 text-indigo-300" />;
  }
}

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { contact, identity } = portfolioConfig;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" ref={sectionRef} className="section-shell pb-20">
      <div data-reveal className="mb-10 max-w-2xl">
        <span className="font-mono text-xs font-medium tracking-[0.22em] text-violet-300">
          {contact.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {contact.headline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {contact.description}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Configurable Social Links */}
        <div data-reveal className="space-y-4 lg:col-span-5">
          {contact.socialLinks.map((link) => {
            const isResume = link.id === 'resume';
            const isEmail = link.id === 'email';
            return (
              <div
                key={link.id}
                className="glass-panel flex items-center justify-between rounded-2xl p-4 transition hover:border-violet-400/40"
              >
                <a
                  href={link.href}
                  target={isEmail || isResume ? undefined : '_blank'}
                  rel={isEmail || isResume ? undefined : 'noreferrer'}
                  download={isResume ? 'Alex-Morgan-Placeholder-Resume.txt' : undefined}
                  className="flex min-w-0 flex-1 items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    {getSocialIcon(link.id)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-400">{link.label}</div>
                    <div className="truncate text-sm font-semibold text-white">
                      {link.value}
                    </div>
                  </div>
                </a>

                {isEmail && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="ml-2 rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:bg-violet-500/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div data-reveal className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                Message Prepared (Demo Form)
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-300">
                Thank you for reaching out. Connect this form to your preferred form endpoint
                (such as Formspree, EmailJS, or a custom API) when personalizing the site.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-xl border border-violet-400/35 bg-violet-500/15 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500/25"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-white/15 bg-[#070510]/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#070510]/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a project idea, collaboration, or hello..."
                  className="w-full resize-none rounded-xl border border-white/15 bg-[#070510]/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-400">
                  Configured for {identity.name} ({identity.location})
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400">
        <span>
          {identity.name} — {identity.portfolioType}
        </span>
        <span>Built with React, Three.js, React Three Fiber & GSAP</span>
      </footer>
    </section>
  );
}
