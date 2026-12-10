import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  prefilledSubject: string;
  onOpenResume: () => void;
}

export default function ContactSection({ prefilledSubject, onOpenResume }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete all required fields before sending your message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.emailPlaceholder);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failures gracefully
    }
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium text-blue-600 dark:text-cyan-400">
            05. Contact
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Get in touch for hiring inquiries or technical collaborations
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Social Channels & Resume Download */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* GitHub (Verified URL) */}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/85 p-5 backdrop-blur-md transition-colors hover:border-blue-500/50 dark:border-slate-800/90 dark:bg-[#0B1120]/80 dark:hover:border-cyan-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-slate-800 dark:text-cyan-300">
                    <Github className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                      GitHub
                    </p>
                    <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                      github.com/Swamy717
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-cyan-400" />
              </a>

              {/* LinkedIn (Placeholder clearly labeled) */}
              <a
                href={PROFILE.links.linkedinPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/85 p-5 backdrop-blur-md transition-colors hover:border-blue-500/50 dark:border-slate-800/90 dark:bg-[#0B1120]/80 dark:hover:border-cyan-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/12 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                    <Linkedin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                      LinkedIn
                    </p>
                    <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                      Profile URL placeholder
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-blue-600 dark:group-hover:text-cyan-400" />
              </a>

              {/* Email (Placeholder clearly labeled + Copy action) */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white/85 p-5 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0B1120]/80">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-slate-950 dark:text-white">
                      Email (Placeholder)
                    </p>
                    <p className="truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                      {PROFILE.links.emailPlaceholder}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy placeholder email address"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Resume Download Option */}
            <div className="rounded-2xl border border-slate-200/90 bg-slate-100/70 p-6 dark:border-slate-800/90 dark:bg-slate-900/65">
              <h3 className="font-display text-base font-semibold text-slate-950 dark:text-white">
                Resume &amp; Candidate Summary
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Preview or download a structured fresher resume template detailing education,
                certifications, technical stack, and hands-on lab projects.
              </p>
              <button
                type="button"
                onClick={onOpenResume}
                className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:bg-cyan-500 dark:hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Download className="h-4 w-4" />
                Preview &amp; Download Resume
              </button>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0B1120]/80 sm:p-8 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  Message prepared for Swamy
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Thank you, <span className="font-semibold text-slate-900 dark:text-white">{name}</span>.
                  Your inquiry regarding{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">{subject}</span> has
                  been validated. Because this static portfolio is built for GitHub Pages, Vercel, or
                  Netlify without a mail server, you can also send it directly via your email client.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.links.emailPlaceholder}?subject=${encodeURIComponent(
                      subject
                    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                  >
                    <Mail className="h-4 w-4" />
                    Open in Email Client
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[42px] items-center rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter or Hiring Manager Name"
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Entry-Level DevOps / SOC Analyst Opportunity"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, interview availability, or questions about my labs and projects..."
                    className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700/90 dark:bg-slate-950/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.65)] transition-all duration-150 hover:bg-blue-500 dark:bg-cyan-500 dark:text-slate-950 dark:shadow-[0_12px_28px_-10px_rgba(6,182,212,0.5)] dark:hover:bg-cyan-400 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
