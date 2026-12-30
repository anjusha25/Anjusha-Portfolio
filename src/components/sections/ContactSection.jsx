import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { MagneticButton } from '../common/MagneticButton';

const ContactScene = lazy(() =>
  import('../3d/ContactScene').then((mod) => ({ default: mod.ContactScene }))
);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

export function ContactSection() {
  const reducedMotion = useReducedMotion();
  const copyTimerRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | submitting | error | sent
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const isSubmitting = status === 'submitting';

  const handleCopy = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMsg('');
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrorMsg('');
    setStatus('idle');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      setStatus('error');
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!trimmedSubject) {
      setStatus('error');
      setErrorMsg('Please enter a subject.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setStatus('error');
      setErrorMsg('Please enter a short message (at least 10 characters).');
      return;
    }

    if (!FORMSPREE_ENDPOINT || !FORMSPREE_ENDPOINT.startsWith('https://formspree.io/')) {
      setStatus('error');
      setErrorMsg(
        'Form endpoint is not configured. Please set VITE_FORMSPREE_ENDPOINT in your environment file.'
      );
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus('sent');
        setForm(INITIAL_FORM);
      } else {
        const apiError =
          Array.isArray(data?.errors) && data.errors.length > 0
            ? data.errors.map((err) => err.message).join(' ')
            : data?.error || 'Something went wrong while sending your message. Please try again.';
        setStatus('error');
        setErrorMsg(apiError);
      }
    } catch {
      setStatus('error');
      setErrorMsg(
        'Unable to send your message right now. Please check your internet connection and try again.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050505] py-24 sm:py-32 lg:py-40"
    >
      {/* Subtle 3D orbital accent */}
      {!reducedMotion && (
        <Suspense fallback={null}>
          <ContactScene />
        </Suspense>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E11D48]/[0.1] blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left: Monumental CTA */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="font-mono-tech text-xs text-[#E11D48]">05</span>
                <span className="h-[1px] w-12 bg-white/15" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.24em] text-zinc-400">
                  Contact
                </span>
              </div>

              <h2 className="font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                Let&apos;s build something{' '}
                <span className="text-stroke-crimson">bold</span>
                <span className="text-[#E11D48]">.</span>
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
                Open to entry-level roles, internships, and collaborative web projects. Drop a message and I&apos;ll get back to you soon.
              </p>

              {/* Social & Email links */}
              <div className="mt-10 flex flex-wrap items-center gap-3">
                {profile.email && (
                  <MagneticButton
                    onClick={handleCopy}
                    cursorLabel={copied ? 'DONE' : 'COPY'}
                    className="group rounded-full border border-white/15 bg-[#0C0C0F]/90 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#E11D48]"
                  >
                    <Mail className="h-4 w-4 text-[#E11D48]" />
                    <span>{profile.email}</span>
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-white" />
                    )}
                  </MagneticButton>
                )}

                {profile.socials.map((social) => {
                  const Icon = social.label === 'GitHub' ? Github : Linkedin;
                  return (
                    <MagneticButton
                      key={social.label}
                      as="a"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      cursorLabel={social.label.toUpperCase()}
                      className="group rounded-full border border-white/15 bg-[#0C0C0F]/90 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#E11D48]"
                    >
                      <Icon className="h-4 w-4 text-[#E11D48]" />
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-white" />
                    </MagneticButton>
                  );
                })}
              </div>

              <AnimatePresence>
                {copied && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-emerald-400"
                  >
                    Copied email to clipboard
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-6 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-2 font-mono-tech uppercase tracking-[0.16em]">
                <MapPin className="h-3.5 w-3.5 text-[#E11D48]" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-2 font-mono-tech uppercase tracking-[0.16em]">
                <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
                {profile.availability}
              </span>
            </div>
          </div>

          {/* Right: Interactive Formspree-Connected Form */}
          <div className="lg:col-span-6">
            <motion.form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isSubmitting}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-white/10 bg-[#0C0C0F]/85 p-6 backdrop-blur-xl sm:p-10"
            >
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="sent"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[380px] flex-col items-center justify-center gap-4 text-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#E11D48]/50 bg-[#E11D48]/15 text-[#E11D48]">
                      <Check className="h-7 w-7" />
                    </span>
                    <h3 className="font-display text-3xl font-bold text-white">
                      Message Received
                    </h3>
                    <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
                      Thank you for reaching out! Your message has been sent successfully and I&apos;ll get back to you soon.
                    </p>
                    <MagneticButton
                      onClick={handleReset}
                      cursorLabel="RESET"
                      className="mt-4 rounded-full border border-white/15 px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-zinc-200 transition-colors hover:border-[#E11D48] hover:text-white"
                    >
                      Send Another Note
                    </MagneticButton>
                  </motion.div>
                ) : (
                  <motion.div key="form-fields" className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-400"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          disabled={isSubmitting}
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full rounded-xl border border-white/10 bg-[#050505]/70 px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#E11D48] disabled:cursor-not-allowed disabled:opacity-60"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-400"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          disabled={isSubmitting}
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="alex@studio.com"
                          className="w-full rounded-xl border border-white/10 bg-[#050505]/70 px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#E11D48] disabled:cursor-not-allowed disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-400"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={form.subject}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                        placeholder="Collaboration / Opportunity"
                        className="w-full rounded-xl border border-white/10 bg-[#050505]/70 px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#E11D48] disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-400"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        required
                        disabled={isSubmitting}
                        value={form.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Tell me about your project, role, or idea..."
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#050505]/70 px-4 py-3.5 text-sm text-white placeholder-zinc-600 outline-none transition-colors focus:border-[#E11D48] disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <AnimatePresence>
                      {status === 'error' && errorMsg && (
                        <motion.p
                          key="error-msg"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="flex items-start gap-2 rounded-xl border border-[#E11D48]/35 bg-[#E11D48]/10 px-4 py-3 text-xs leading-relaxed text-[#FF6B86]"
                        >
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D48]" />
                          <span>{errorMsg}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <MagneticButton
                      type="submit"
                      disabled={isSubmitting}
                      cursorLabel={isSubmitting ? 'WAIT' : 'SEND'}
                      className="crimson-glow mt-1 w-full rounded-full bg-[#E11D48] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF2E54] disabled:hover:bg-[#E11D48]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </MagneticButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
