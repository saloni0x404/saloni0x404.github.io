import { skillGroups } from '@/data/skills';
import { Reveal, SectionHeading } from '@/components/Reveal';

const groupIcons: Record<string, string> = {
  security: 'SHLD',
  tooling: 'TOOL',
  dev: 'DEV.',
  network: 'NETW',
};

export function Skills() {
  return (
    <section id="skills" className="border-b border-ink-700 bg-ink-900/40">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading
          index="02"
          label="Technical Skills"
          title="Tools and domains I work in"
          description="Organized by what they're for, not by percentage — proficiency is shown in the projects, not in a bar."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.handle} delay={gi * 0.06}>
              <div className="group h-full border border-ink-600 bg-ink-900/80 transition-colors hover:border-accent-700/50">
                <div className="flex items-center justify-between border-b border-ink-600 px-5 py-3">
                  <h3 className="text-sm font-medium tracking-wide text-mist-100">{group.label}</h3>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-mist-700">
                    [{groupIcons[group.handle]}]
                  </span>
                </div>
                <ul className="flex flex-wrap gap-2 p-5">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="cursor-default border border-ink-600 bg-ink-800/60 px-2.5 py-1 font-mono text-[11px] text-mist-300 transition-all hover:border-accent-700/70 hover:text-accent-200"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
