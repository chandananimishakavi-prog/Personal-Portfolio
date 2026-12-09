import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar } from 'lucide-react';
import { CERTIFICATIONS } from '../data/experience';

export default function Achievements() {
  return (
    <section id="certifications" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/20 via-blue-500/15 to-cyan-500/15 border border-blue-500/25 flex items-center justify-center">
              <BadgeCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                Credentials
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Certifications
              </h2>
            </div>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {CERTIFICATIONS.length} verified credentials
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="glass-card rounded-2xl p-5 hover:border-cyan-500/45 transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                    {cert.category}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {cert.date}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white leading-snug">
                  {cert.title}
                </h3>
              </div>

              <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <Award className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                <span>{cert.issuer}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
