import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Education
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Academic foundation in computer applications.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Academic timeline centered on Master of Computer Applications (MCA) with editable entries for prior degrees in{' '}
            <code className="font-mono text-xs text-blue-600 dark:text-cyan-300">
              src/data/education.js
            </code>
            .
          </p>
        </motion.div>

        <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-2.5 sm:before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-violet-500/30">
          {EDUCATION_LIST.map((edu, index) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="relative glass-card rounded-3xl p-6 sm:p-7 hover:border-blue-500/40 dark:hover:border-cyan-500/40 transition-all"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[27px] top-8 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 ring-4 ring-slate-50 dark:ring-[#060913]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/15 border border-blue-500/25 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      edu.status.includes('Current')
                        ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border-cyan-500/30'
                        : 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/25'
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  {edu.period}
                </span>
                {edu.grade && (
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-violet-400" />
                    {edu.grade}
                  </span>
                )}
              </div>

              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {edu.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
