import { ArrowUpRight } from 'lucide-react';
import type { CaseStudy } from '@/lib/caseStudyTypes';
import { ProjectCover } from '@/components/ProjectCover';
import { Reveal, SectionHeading } from '@/components/Reveal';

interface ProjectsProps {
  studies: CaseStudy[] | null;
  onOpen: (slug: string) => void;
}

export function Projects({ studies, onOpen }: ProjectsProps) {
  return (
    <section id="projects" className="border-b border-ink-700">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading
          index="03"
          label="Featured Projects"
          title="Work I can walk you through"
          description="Each project opens into a case study — the problem, the method, the evidence, and what I'd do differently."
        />
        {!studies ? (
          <p className="py-10 font-mono text-xs text-mist-600">Loading case studies…</p>
        ) : (
          <div className="space-y-0">
            {studies.map((study, i) => (
              <Reveal key={study.slug} delay={0.04 * i}>
                <article className="group border-t border-ink-600 last:border-b">
                  <div className={`grid lg:grid-cols-[0.9fr_1.1fr] ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                    <button
                      type="button"
                      onClick={() => onOpen(study.slug)}
                      className="focusable relative block overflow-hidden text-left"
                      aria-label={`Open case study: ${study.title}`}
                    >
                      <div className="transition-transform duration-500 group-hover:scale-[1.02]">
                        <ProjectCover study={study} index={i} />
                      </div>
                    </button>
                    <div className="flex flex-col justify-center p-6 sm:p-10">
                      <p className="mono-label text-mist-700 flex items-center gap-3">
                        <span className="text-accent-500">{String(i + 1).padStart(2, '0')}</span>
                        {study.status}
                      </p>
                      <h3 className="mt-3 text-xl font-semibold tracking-tight text-mist-50 sm:text-2xl">
                        {study.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-mist-500">{study.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                        {study.stack.slice(0, 6).map((tech) => (
                          <li
                            key={tech}
                            className="border border-ink-600 px-2 py-0.5 font-mono text-[10px] text-mist-500"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => onOpen(study.slug)}
                        className="focusable mt-7 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-accent-400 transition-colors hover:text-accent-300"
                      >
                        Read case study
                        <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
