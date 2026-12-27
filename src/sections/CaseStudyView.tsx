import { ArrowLeft, BookOpen, ExternalLink } from 'lucide-react';
import type { CaseStudy, CaseStudySection } from '@/lib/caseStudyTypes';
import { ProjectCover } from '@/components/ProjectCover';
import { Reveal } from '@/components/Reveal';

interface CaseStudyViewProps {
  study: CaseStudy;
  onBack: () => void;
}

export function CaseStudyView({ study, onBack }: CaseStudyViewProps) {
  return (
    <div>
      <div className="border-b border-ink-700 bg-ink-900/40">
        <div className="site-container pt-28 pb-16">
          <button
            type="button"
            onClick={onBack}
            className="focusable inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-mist-500 transition-colors hover:text-accent-300"
          >
            <ArrowLeft size={14} /> All projects
          </button>
          <p className="mono-label text-accent-500 mt-10">Case study — {study.status}</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-mist-50 sm:text-5xl">
            {study.title}
          </h1>
          <dl className="mt-8 grid gap-6 font-mono text-[11px] sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ink-600 sm:border-y sm:border-ink-600">
            <div className="sm:pr-6">
              <dt className="text-mist-700 tracking-[0.16em] uppercase">Role</dt>
              <dd className="mt-2 text-mist-300 normal-case tracking-normal">{study.role}</dd>
            </div>
            <div className="sm:px-6">
              <dt className="text-mist-700 tracking-[0.16em] uppercase">Timeline</dt>
              <dd className="mt-2 text-mist-300">{study.timeline}</dd>
            </div>
            <div className="sm:pl-6">
              <dt className="text-mist-700 tracking-[0.16em] uppercase">Repository</dt>
              <dd className="mt-2">
                {study.github_url ? (
                  <a
                    href={study.github_url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-accent-400 hover:text-accent-300 transition-colors"
                  >
                    View on GitHub <ExternalLink size={12} />
                  </a>
                ) : (
                  <span className="text-mist-600">—</span>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-b border-ink-700">
        <div className="site-container">
          <ProjectCover study={study} index={Number(study.position - 1) || 0} />
        </div>
      </div>

      <div className="site-container grid gap-14 py-16 lg:grid-cols-[0.3fr_0.7fr] lg:gap-16">
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Case study contents">
          <p className="mono-label text-mist-700 mb-4 flex items-center gap-2">
            <BookOpen size={13} /> Contents
          </p>
          <ol className="space-y-2.5 border-l border-ink-600 pl-4">
            {study.sections.map((s, i) => (
              <li key={s.heading}>
                <a
                  href={`#cs-${i}`}
                  className="focusable text-xs text-mist-500 transition-colors hover:text-accent-300"
                >
                  {String(i + 1).padStart(2, '0')} — {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <div className="space-y-14">
          {study.sections.map((section, i) => (
            <CaseSection key={section.heading} section={section} index={i} />
          ))}

          {study.lessons.length > 0 ? (
            <Reveal>
              <section aria-label="Lessons learned">
                <h2 className="text-lg font-semibold text-mist-50">Lessons learned</h2>
                <ul className="mt-5 space-y-3">
                  {study.lessons.map((lesson) => (
                    <li key={lesson} className="flex gap-3 text-sm leading-relaxed text-mist-400">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-accent-600" aria-hidden="true" />
                      {lesson}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ) : null}

          <Reveal>
            <div className="border border-ink-600 bg-ink-900/70 p-6">
              <p className="mono-label text-mist-700">Stack used</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {study.stack.map((tech) => (
                  <li key={tech} className="border border-ink-600 bg-ink-800/60 px-2.5 py-1 font-mono text-[11px] text-mist-300">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function CaseSection({ section, index }: { section: CaseStudySection; index: number }) {
  return (
    <Reveal>
      <section id={`cs-${index}`} aria-label={section.heading} className="scroll-mt-24">
        <h2 className="flex items-center gap-3 text-lg font-semibold text-mist-50">
          <span className="font-mono text-xs text-accent-600">{String(index + 1).padStart(2, '0')}</span>
          {section.heading}
        </h2>
        <div className="mt-4 space-y-4 border-l border-ink-600 pl-5">
          {section.blocks.map((block, bi) => {
            if (block.type === 'paragraph') {
              return (
                <p key={bi} className="text-sm leading-relaxed text-mist-400">
                  {block.text}
                </p>
              );
            }
            if (block.type === 'list') {
              return (
                <ul key={bi} className="space-y-2.5">
                  {block.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-mist-400">
                      <span className="mt-1.5 h-1 w-3 shrink-0 bg-ink-600" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <div key={bi} className="overflow-hidden border border-ink-600">
                <div className="flex items-center justify-between border-b border-ink-600 bg-ink-850 px-4 py-1.5">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-mist-700">
                    {block.lang}
                  </span>
                </div>
                <pre className="overflow-x-auto bg-ink-950 px-4 py-3.5 font-mono text-[12px] leading-relaxed text-term-300">
                  <code>{block.text}</code>
                </pre>
              </div>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}
