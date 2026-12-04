import { motion } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

const FLOATING_BADGES = [
  { label: '', icon: Code2, pos: '-top-4 left-4', delay: 0 },
  { label: '', icon: BrainCircuit, pos: 'top-10 -right-4', delay: 0.4 },
  { label: '', icon: Database, pos: '-bottom-4 left-8', delay: 0.8 },
];

export default function Hero({ onOpenResume }) {
  const handleResumeAction = () => {
    if (PROFILE.resumePdfAvailable && PROFILE.resumeUrl) {
      const a = document.createElement('a');
      a.href = PROFILE.resumeUrl;
      a.download = 'Chandana_Nimishakavi_Resume.pdf';
      a.click();
    } else {
      onOpenResume();
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Subtle ambient grid & gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light dark:bg-grid-dark bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-violet-600/15 dark:bg-violet-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 w-96 h-96 rounded-full bg-cyan-500/15 dark:bg-cyan-500/15 blur-3xl"
      />

      <div className="section-container relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-cyan-300 text-xs font-mono font-medium tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>{PROFILE.heroEyebrow}</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              {PROFILE.name}
            </h1>
            <p className="font-display text-lg sm:text-xl font-semibold gradient-text">
              {PROFILE.heroTitle}
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
            {PROFILE.heroDescription}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:brightness-110 shadow-glow transition-all"
            >
              <span>View My Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={handleResumeAction}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-slate-800 dark:text-slate-100 hover:border-blue-500/60 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/70 transition-colors"
            >
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social links */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium glass-card text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-500 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium glass-card text-slate-700 dark:text-slate-200 hover:border-blue-500/50 hover:text-blue-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <a
                href="#contact"
                title="Add your LinkedIn URL in src/data/profile.js"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium glass-card text-slate-600 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            )}

            <a
              href={PROFILE.email ? `mailto:${PROFILE.email}` : '#contact'}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium glass-card text-slate-700 dark:text-slate-200 hover:border-violet-500/50 hover:text-violet-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* Right column: Developer visual + easily replaceable profile slot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="lg:col-span-5 relative flex justify-center"
        >
          <div className="relative w-full max-w-md">
            {/* Ambient halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-blue-500/20 to-cyan-400/25 blur-2xl"
            />

            {/* Main glass frame */}
            <div className="relative rounded-3xl p-5 glass-card shadow-2xl">
              {/* Top window bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200/70 dark:border-slate-800/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  developer.profile.jsx
                </span>
              </div>

              {/* Replaceable Profile Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/70 dark:border-slate-800 bg-slate-950 aspect-square max-h-72 mx-auto">
                <img
                  src={PROFILE.profileImage}
                  alt={
                    PROFILE.hasCustomPhoto
                      ? `${PROFILE.name} profile portrait`
                      : `${PROFILE.name} monogram placeholder — replaceable with profile photo`
                  }
                  className="w-full h-full object-cover object-bottom"
                />
              </div>
            </div>

            {/* Subtle floating technology badges */}
            {FLOATING_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.label}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: badge.delay,
                  }}
                  className={`hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-card shadow-lg text-xs font-medium text-slate-800 dark:text-slate-100 absolute ${badge.pos}`}
                >
                  <Icon className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{badge.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
