import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyDraft = async () => {
    const formatted = `Name: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    // Never simulate a fake success if no backend/form endpoint is configured.
    if (!PROFILE.contactEndpoint) {
      setStatus({
        type: 'unconfigured',
        message:
          'No live form endpoint is connected yet (set contactEndpoint in src/data/profile.js, e.g. Formspree or Web3Forms). Your message has NOT been sent automatically — copy your message below or reach out via the direct links.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(PROFILE.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Your message has been delivered. Thank you for reaching out!',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send right now. Please try again later or copy your message and use the direct contact links.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = PROFILE.email
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        form.subject || 'Portfolio Inquiry'
      )}&body=${encodeURIComponent(
        form.message
          ? `Hi Chandana,\n\n${form.message}\n\nBest regards,\n${form.name || ''}`
          : ''
      )}`
    : null;

  return (
    <section id="contact" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Contact
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Let&apos;s Build Something Together
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            I&apos;m always interested in learning, collaborating, and exploring opportunities to build impactful software solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-4"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-cyan-500/50 transition-all group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center border border-slate-700">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    GitHub
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    @{PROFILE.githubUsername}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
            </a>

            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-blue-500/50 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center border border-blue-500/25">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                      LinkedIn
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Connect on LinkedIn
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
              </a>
            ) : (
              <div className="glass-card rounded-2xl p-5 flex items-center gap-3.5 border-dashed border-slate-300 dark:border-slate-700">
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    LinkedIn
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Add <code className="font-mono">linkedinUrl</code> in{' '}
                    <code className="font-mono">src/data/profile.js</code>
                  </p>
                </div>
              </div>
            )}

            {PROFILE.email ? (
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-violet-500/50 transition-all group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-violet-500/15 text-violet-400 flex items-center justify-center border border-violet-500/25">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                      Email
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-violet-400 transition-colors" />
              </a>
            ) : (
              <div className="glass-card rounded-2xl p-5 flex items-center gap-3.5 border-dashed border-slate-300 dark:border-slate-700">
                <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center border border-violet-500/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    Email
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Add <code className="font-mono">email</code> in{' '}
                    <code className="font-mono">src/data/profile.js</code>
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-xs text-rose-500">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1 text-xs text-rose-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Opportunity, collaboration, or project inquiry"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500"
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1 text-xs text-rose-500">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, project, or collaboration idea..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 resize-y"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1 text-xs text-rose-500">
                  {errors.message}
                </p>
              )}
            </div>

            {status.type !== 'idle' && (
              <div
                role="status"
                className={`rounded-2xl p-4 text-xs sm:text-sm flex flex-col gap-3 border ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-300'
                    : status.type === 'unconfigured'
                      ? 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-300'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>

                {status.type === 'unconfigured' && (
                  <div className="flex flex-wrap gap-2 pl-6">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-slate-800 text-white hover:brightness-110"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied Message' : 'Copy Message'}</span>
                    </button>
                    {mailtoHref && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:brightness-110"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {PROFILE.contactEndpoint
                  ? 'Connected to live submission endpoint.'
                  : 'Validation active · Add contactEndpoint in src/data/profile.js for live delivery.'}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:brightness-110 disabled:opacity-60 shadow-glow transition-all"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
