import { experience, education } from '@/data/experience';
import { Reveal, SectionHeading } from '@/components/Reveal';
import { Award, BookOpen } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="border-b border-ink-700 bg-ink-900/40">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading index="04" label="Experience" title="Where the work happened" />
        <div className="relative">
          <div className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px bg-ink-600" aria-hidden="true" />
          <div className="space-y-12">
            {experience.map((job, i) => (
              <Reveal key={job.role} delay={i * 0.05}>
                <article className="relative pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 ${
                      job.current ? 'border-term-400 bg-ink-950' : 'border-ink-600 bg-ink-950'
                    }`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold text-mist-50">{job.role}</h3>
                    <span className="font-mono text-[11px] text-mist-600">{job.period}</span>
                  </div>
                  <p className="mt-1 flex items-center gap-2 text-sm text-accent-400">
                    {job.org}
                    {job.current ? (
                      <span className="border border-term-500/40 bg-term-500/10 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.14em] uppercase text-term-400">
                        Current
                      </span>
                    ) : null}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-mist-500">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-mist-600" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="border-b border-ink-700">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading index="05" label="Education" title="Academic background" />
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((edu, i) => (
            <Reveal key={edu.degree} delay={i * 0.06}>
              <div className="h-full border border-ink-600 bg-ink-900/70 p-6 transition-colors hover:border-accent-700/50">
                <BookOpen size={18} className="text-accent-400" aria-hidden="true" />
                <h3 className="mt-4 font-semibold leading-snug text-mist-50">{edu.degree}</h3>
                <p className="mt-2 text-sm text-mist-500">{edu.school}</p>
                <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-mist-600">{edu.period}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const trainingItems = [
  {
    title: 'TryHackMe — cybersecurity learning paths',
    detail: 'In progress',
  },
  {
    title: 'Member, Women Tech Domain — GDGSKN',
    detail: '2025 — Present',
  },
  {
    title: 'Co-Organizer, Coding Club — Pravara Polytechnic',
    detail: 'During diploma studies',
  },
];

export function Training() {
  return (
    <section id="training" className="border-b border-ink-700 bg-ink-900/40">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading
          index="06"
          label="Training and Community"
          title="Continuous learning, in and out of class"
        />
        <ul>
          {trainingItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <li className="group flex flex-wrap items-baseline justify-between gap-3 border-t border-ink-600 py-5 last:border-b">
                <span className="flex items-center gap-3 text-sm text-mist-200">
                  <Award size={15} className="text-accent-500" aria-hidden="true" />
                  {item.title}
                </span>
                <span className="font-mono text-[11px] text-mist-600">{item.detail}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
