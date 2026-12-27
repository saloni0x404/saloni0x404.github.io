import { Github, BookOpen } from 'lucide-react';
import { repositories } from '@/data/repositories';
import { profile } from '@/data/profile';
import { Reveal, SectionHeading } from '@/components/Reveal';

export function GitHubSection() {
  return (
    <section id="github" className="border-b border-ink-700">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading
          index="07"
          label="GitHub"
          title="Repositories I maintain"
          description="A curated view of my public work. Live counts and activity live on GitHub itself — I don't reproduce numbers I can't verify."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {repositories.map((repo, i) => (
            <Reveal key={repo.name} delay={i * 0.05}>
              <article
                className={`h-full border p-6 transition-colors ${
                  repo.featured
                    ? 'border-ink-600 bg-ink-900/80 hover:border-accent-700/60'
                    : 'border-ink-700 bg-ink-900/40 hover:border-ink-600'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focusable group flex items-center gap-2.5 font-mono text-sm text-accent-300"
                  >
                    <Github size={15} className="text-mist-600 group-hover:text-accent-300 transition-colors" />
                    {repo.name}
                  </a>
                  <span className="shrink-0 border border-ink-600 px-2 py-0.5 font-mono text-[10px] text-mist-600">
                    {repo.language}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-mist-500">{repo.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {repo.tech.map((tech) => (
                    <li key={tech} className="border border-ink-600 bg-ink-800/50 px-2 py-0.5 font-mono text-[10px] text-mist-400">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-5">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focusable inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-mist-500 transition-colors hover:text-accent-300"
                  >
                    Repository
                  </a>
                  <a
                    href={repo.readme}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="focusable inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-mist-500 transition-colors hover:text-accent-300"
                  >
                    <BookOpen size={12} /> README
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="focusable mt-10 inline-flex items-center gap-2 border border-ink-600 px-5 py-2.5 text-sm text-mist-200 transition-colors hover:border-accent-700 hover:text-accent-200"
          >
            <Github size={16} /> All repositories on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  );
}
