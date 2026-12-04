import { motion } from 'framer-motion';
import {
  Database,
  Layout,
  PieChart,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';

const CATEGORY_ICONS = {
  Terminal,
  Layout,
  Server,
  Database,
  Sparkles,
  PieChart,
  Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Technical Skills
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Technologies grounded in real projects & coursework.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Tools, languages, and frameworks applied across full-stack engineering, Python automation, AI/ML modeling, and data analytics.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.icon] || Terminal;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="glass-card rounded-2xl p-6 hover:border-blue-500/40 dark:hover:border-cyan-500/40 transition-all flex flex-col"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${category.accent}`} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      title={skill.context}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 hover:border-cyan-500/40 transition-colors"
                    >
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 block">
                        {skill.name}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                        {skill.context}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
