import { motion } from 'framer-motion';
import { ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Contact() {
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

        {/* Direct channels */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-cyan-500/50 transition-all group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-slate-900 dark:bg-slate-800 text-white flex items-center justify-center border border-slate-700 shrink-0">
                <Github className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                  GitHub
                </p>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                  @{PROFILE.githubUsername}
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors shrink-0" />
          </a>

          {PROFILE.linkedinUrl ? (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-blue-500/50 transition-all group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-blue-500/15 text-blue-500 flex items-center justify-center border border-blue-500/25 shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    LinkedIn
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    Connect on LinkedIn
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors shrink-0" />
            </a>
          ) : (
            <div className="glass-card rounded-2xl p-5 flex items-center gap-3.5 border-dashed border-slate-300 dark:border-slate-700">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20 shrink-0">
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
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-violet-500/15 text-violet-400 flex items-center justify-center border border-violet-500/25 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                    Email
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {PROFILE.email}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-violet-400 transition-colors shrink-0" />
            </a>
          ) : (
            <div className="glass-card rounded-2xl p-5 flex items-center gap-3.5 border-dashed border-slate-300 dark:border-slate-700">
              <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center border border-violet-500/20 shrink-0">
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
      </div>
    </section>
  );
}
