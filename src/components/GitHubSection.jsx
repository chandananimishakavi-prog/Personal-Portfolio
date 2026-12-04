import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, GitFork, Github, Star, Users } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GITHUB_COLLABORATIVE_REPOS, GITHUB_PERSONAL_REPOS } from '../data/github';

export default function GitHubSection() {
  const [liveStats, setLiveStats] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setLiveStats({
            publicRepos: data.public_repos,
            followers: data.followers,
          });
        }
      })
      .catch(() => {
        // Fallback silently to verified local snapshot
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github" className="py-20 sm:py-24 relative">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              GitHub Integration
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Repositories & open-source activity.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Personal repositories on{' '}
              <code className="font-mono text-blue-600 dark:text-cyan-300">
                @{PROFILE.githubUsername}
              </code>{' '}
              alongside collaborative team repositories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {liveStats && (
              <div className="px-3.5 py-2 rounded-xl glass-card text-xs font-mono text-slate-700 dark:text-slate-300 flex items-center gap-3">
                <span>{liveStats.publicRepos} public repos</span>
                <span className="text-slate-400">·</span>
                <span>{liveStats.followers} followers</span>
              </div>
            )}

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 hover:brightness-110 shadow-glow transition-all"
            >
              <Github className="w-4 h-4" />
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Personal Repositories */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <GitBranch className="w-4 h-4 text-cyan-400" />
            <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
              Personal Repositories ({PROFILE.githubUsername})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GITHUB_PERSONAL_REPOS.map((repo, idx) => (
              <motion.a
                key={repo.fullName}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="glass-card rounded-2xl p-5 hover:border-cyan-500/45 hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors break-all">
                      {repo.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-1" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {repo.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0 flex items-center gap-1">
                    {repo.status.includes('★') && <Star className="w-3 h-3 text-amber-400" />}
                    {repo.status.includes('Forked') && <GitFork className="w-3 h-3 text-blue-400" />}
                    {repo.status}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Collaborative Repositories */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-violet-400" />
            <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white">
              Collaborative Repositories
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GITHUB_COLLABORATIVE_REPOS.map((repo) => (
              <a
                key={repo.fullName}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="glass-card rounded-2xl p-5 hover:border-violet-500/45 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-sm font-semibold text-slate-900 dark:text-white group-hover:text-violet-400 transition-colors">
                      {repo.fullName}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/25">
                      {repo.relationship}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {repo.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
