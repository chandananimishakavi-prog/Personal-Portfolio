import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Code2, GraduationCap } from 'lucide-react';
import { ABOUT_CARDS, PROFILE } from '../data/profile';

const ICON_MAP = {
  GraduationCap,
  Code2,
  BrainCircuit,
  BarChart3,
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            About Me
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Building practical software across web, AI, and analytics.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8 space-y-4"
          >
            <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
              {PROFILE.introParagraph}
            </p>
            <div className="h-px bg-slate-200 dark:bg-slate-800" />
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* 4 Pillar Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ABOUT_CARDS.map((card, index) => {
              const Icon = ICON_MAP[card.icon] || Code2;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="glass-card rounded-2xl p-5 hover:border-blue-500/40 dark:hover:border-cyan-500/40 transition-all group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br border flex items-center justify-center mb-4 ${card.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs font-mono text-blue-600 dark:text-cyan-400 mt-0.5 mb-2">
                    {card.subtitle}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
