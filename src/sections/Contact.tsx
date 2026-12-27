import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { Reveal, SectionHeading } from '@/components/Reveal';

export function Contact() {
  return (
    <section id="contact" className="grid-texture border-b border-ink-700">
      <div className="site-container py-24 sm:py-28">
        <SectionHeading
          index="08"
          label="Contact"
          title="Let's talk security work"
          description="The fastest way to reach me is email — I read everything and reply to real messages."
        />
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="border border-ink-600 bg-ink-900/80">
              <div className="border-b border-ink-600 px-5 py-3">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-mist-700">
                  contact — direct channels
                </span>
              </div>
              <div className="divide-y divide-ink-700">
                <a
                  href={`mailto:${profile.email}`}
                  className="focusable group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-ink-800/60"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-ink-600 text-accent-400">
                    <Mail size={16} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-mist-700">Email</span>
                    <span className="mt-1 block text-sm text-mist-200 group-hover:text-accent-200 transition-colors">
                      {profile.email}
                    </span>
                  </span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="focusable group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-ink-800/60"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-ink-600 text-accent-400">
                    <Linkedin size={16} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-mist-700">LinkedIn</span>
                    <span className="mt-1 block text-sm text-mist-200 group-hover:text-accent-200 transition-colors">
                      linkedin.com/in/saloni0x404
                    </span>
                  </span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="focusable group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-ink-800/60"
                >
                  <span className="flex h-9 w-9 items-center justify-center border border-ink-600 text-accent-400">
                    <Github size={16} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] uppercase text-mist-700">GitHub</span>
                    <span className="mt-1 block text-sm text-mist-200 group-hover:text-accent-200 transition-colors">
                      github.com/{profile.githubUser}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between gap-10">
              <blockquote className="border-l-2 border-accent-700/60 pl-6">
                <p className="text-xl leading-relaxed text-mist-100 sm:text-2xl">
                  "I can explain my technical work, document my findings, and show evidence of
                  what I've built."
                </p>
              </blockquote>
              <div className="space-y-3 font-mono text-[12px] text-mist-600">
                <p className="flex items-center gap-2">
                  <MapPin size={14} className="text-accent-600" /> {profile.location}
                </p>
                <p className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-term-400" aria-hidden="true" />
                  Available for cybersecurity internships
                </p>
                <p className="pt-2 text-mist-700">// No contact form — email reaches me directly.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
