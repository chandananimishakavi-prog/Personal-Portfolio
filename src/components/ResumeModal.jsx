import { useEffect } from 'react';
import { ExternalLink, Printer, X, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SKILL_CATEGORIES } from '../data/skills';
import { EXPERIENCES, CERTIFICATIONS } from '../data/experience';
import { EDUCATION_LIST } from '../data/education';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800 print:hidden">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Resume Preview
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                View the hosted resume or print/save this summary as PDF.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Resume</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-blue-600 hover:brightness-110"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable resume summary based solely on verified profile data */}
        <div className="mt-6 space-y-5 text-sm text-slate-700 dark:text-slate-200">
          <div>
            <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {PROFILE.name}
            </h4>
            <p className="text-blue-600 dark:text-cyan-400 font-medium">
              {PROFILE.extendedTitle}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              GitHub: {PROFILE.githubUrl}
              {PROFILE.email ? ` · Email: ${PROFILE.email}` : ''}
              {PROFILE.linkedinUrl ? ` · LinkedIn: ${PROFILE.linkedinUrl}` : ''}
            </p>
          </div>

          <div>
            <h5 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Summary
            </h5>
            <p className="leading-relaxed">{PROFILE.introParagraph}</p>
          </div>

          <div>
            <h5 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Education
            </h5>
            <p className="font-semibold text-slate-900 dark:text-white">
              {EDUCATION_LIST[0].degree}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {EDUCATION_LIST[0].institution} · {EDUCATION_LIST[0].period}
            </p>
          </div>

          <div>
            <h5 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Internships
            </h5>
            <div className="space-y-3">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {exp.role} — {exp.organization}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    {exp.technologies.join(' · ')}
                  </p>
                  <ul className="list-disc list-inside text-xs space-y-0.5 text-slate-600 dark:text-slate-300">
                    {exp.tasks.map((task, i) => (
                      <li key={i}>{task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Technical Skills
            </h5>
            <div className="space-y-1 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {cat.title}:{' '}
                  </span>
                  {cat.items.map((i) => i.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Certifications
            </h5>
            <ul className="list-disc list-inside text-xs space-y-1 text-slate-600 dark:text-slate-300">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {cert.title}
                  </span>{' '}
                  — {cert.issuer} ({cert.date})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
