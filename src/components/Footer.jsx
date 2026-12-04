import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#050811]/90 backdrop-blur-xl">
      <div className="section-container py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 p-[1.5px]">
            <span className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center font-display font-bold text-xs text-white">
              {PROFILE.shortLogo}
            </span>
          </span>
          <div>
            <p className="font-display font-semibold text-sm text-slate-900 dark:text-white">
              {PROFILE.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PROFILE.roleLabel} · {PROFILE.educationBadge}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.linkedinUrl || '#contact'}
            target={PROFILE.linkedinUrl ? '_blank' : undefined}
            rel={PROFILE.linkedinUrl ? 'noreferrer' : undefined}
            aria-label="LinkedIn profile"
            title={PROFILE.linkedinUrl ? 'LinkedIn' : 'Add LinkedIn URL in src/data/profile.js'}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href={PROFILE.email ? `mailto:${PROFILE.email}` : '#contact'}
            aria-label="Email contact"
            title={PROFILE.email ? PROFILE.email : 'Add email in src/data/profile.js'}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-violet-500/50 hover:text-violet-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-right">
          {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
