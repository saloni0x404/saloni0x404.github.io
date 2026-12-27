import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, FileDown, Github, Linkedin, MapPin, Send } from 'lucide-react';
import { profile } from '@/data/profile';
import { RESUME_URL } from '@/lib/resume';

const bootLines = [
  { prompt: '$', text: 'whoami', out: 'sghodechor — defensive security' },
  { prompt: '$', text: 'cat focus.txt', out: 'soc · threat-hunting · forensics' },
  { prompt: '$', text: 'uptime --status', out: 'learning in public, always' },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="home" className="grid-texture relative overflow-hidden border-b border-ink-700">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent-700/10 blur-3xl"
      />
      <div className="site-container relative grid gap-14 pb-24 pt-32 sm:pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:pb-32">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mono-label text-accent-500 flex items-center gap-3"
          >
            <span className="inline-block h-1.5 w-1.5 bg-term-400" aria-hidden="true" />
            {profile.headline}
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-mist-50 sm:text-6xl"
          >
            Saloni
            <br />
            Ghodechor
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 font-mono text-sm text-mist-500"
          >
            {profile.focus.join('  ·  ')}
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-6 max-w-xl leading-relaxed text-mist-300"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="focusable group inline-flex items-center gap-2 border border-accent-600 bg-accent-500/10 px-5 py-2.5 text-sm font-medium text-accent-200 transition-colors hover:bg-accent-500/20"
            >
              Explore my work
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={RESUME_URL}
              download
              className="focusable inline-flex items-center gap-2 border border-ink-600 px-5 py-2.5 text-sm text-mist-200 transition-colors hover:border-mist-600 hover:text-mist-50"
            >
              <FileDown size={16} />
              Download resume
            </a>
            <a
              href="#contact"
              className="focusable inline-flex items-center gap-2 px-2 py-2.5 text-sm text-mist-400 transition-colors hover:text-accent-300"
            >
              <Send size={15} />
              Get in touch
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-6 text-xs text-mist-600"
          >
            <a href={profile.github} target="_blank" rel="noreferrer noopener" className="focusable flex items-center gap-2 hover:text-accent-300 transition-colors">
              <Github size={15} /> saloni0x404
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="focusable flex items-center gap-2 hover:text-accent-300 transition-colors">
              <Linkedin size={15} /> saloni-g
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={15} /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.aside
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="lg:justify-self-end lg:w-[380px]"
          aria-label="Profile summary panel"
        >
          <div className="border border-ink-600 bg-ink-900/90 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-ink-600 px-4 py-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-ink-600" />
                <span className="h-2 w-2 rounded-full bg-ink-600" />
                <span className="h-2 w-2 rounded-full bg-term-500/80" />
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-mist-700">
                profile — zsh
              </span>
            </div>
            <div className="space-y-3 px-5 py-5 font-mono text-[12px] leading-relaxed">
              {bootLines.map((line, i) => (
                <div key={line.text}>
                  <p>
                    <span className="text-term-400">{line.prompt} </span>
                    <span className="text-mist-100">{line.text}</span>
                  </p>
                  <p className="text-mist-500">→ {line.out}</p>
                  {i === bootLines.length - 1 ? (
                    <p className="text-term-400">
                      ${' '}
                      <span className="cursor-blink text-term-300" aria-hidden="true">
                        ▍
                      </span>
                    </p>
                  ) : null}
                </div>
              ))}
              <div className="mt-4 space-y-1.5 border-t border-ink-700 pt-4 text-[11px] text-mist-600">
                <p>loc&nbsp;&nbsp;&nbsp;&nbsp;{profile.location}</p>
                <p>focus&nbsp;&nbsp;defensive security</p>
                <p>status&nbsp;<span className="text-term-400">open to internships</span></p>
              </div>
            </div>
          </div>
          <p className="mt-3 text-right font-mono text-[10px] tracking-[0.18em] text-mist-700">
            FIG. 01 — OPERATOR PROFILE
          </p>
        </motion.aside>
      </div>
    </section>
  );
}
