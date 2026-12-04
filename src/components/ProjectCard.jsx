import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Github, Layers } from 'lucide-react';

const STATUS_STYLES = {
  Completed: 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-300 border-emerald-500/30',
  Collaborative: 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/30',
  'In Development': 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
  'Repository Initialized':
    'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30',
  'Private Repository':
    'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30',
};

export default function ProjectCard({ project, onViewDetails }) {
  const statusStyle = STATUS_STYLES[project.status] || STATUS_STYLES.Completed;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="glass-card rounded-3xl overflow-hidden flex flex-col hover:border-blue-500/50 dark:hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 group"
    >
      {/* Architectural Thumbnail / Optional Screenshot */}
      <div className="relative h-44 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80 bg-slate-950">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${project.visualTheme} p-5 flex flex-col justify-between relative`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-grid-dark bg-[size:22px_22px] opacity-40"
            />
            <div className="relative flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-950/75 text-cyan-300 border border-slate-700/80">
                {project.visualTag}
              </span>
              <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${statusStyle}`}>
                {project.status}
              </span>
            </div>

            <div className="relative flex flex-wrap gap-1.5">
              {project.highlights?.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-950/70 text-slate-200 border border-slate-700/70"
                >
                  <Layers className="w-3 h-3 text-cyan-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-3">
          <p className="text-xs font-mono text-blue-600 dark:text-cyan-400 mb-1">
            {project.shortLabel}
          </p>
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
            {project.title}
          </h3>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Key features preview */}
        <ul className="space-y-1.5 mb-5 text-xs text-slate-600 dark:text-slate-400">
          {project.features.slice(0, 3).map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
              <span className="line-clamp-2">{feature}</span>
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/70"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 transition-all"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-cyan-300 hover:bg-blue-500/20 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Details</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
