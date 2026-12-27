import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'border-b border-ink-600 bg-ink-950/95 backdrop-blur'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="site-container flex h-16 items-center justify-between">
        <a href="#home" className="focusable group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-7 w-7 items-center justify-center border border-accent-700/60 bg-accent-500/10 font-mono text-[11px] text-accent-300">
            sg
          </span>
          <span className="font-mono text-xs tracking-[0.22em] text-mist-300 group-hover:text-mist-50 transition-colors">
            {profile.firstName}.GHO
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focusable font-mono text-[11px] tracking-[0.16em] uppercase text-mist-500 hover:text-accent-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-3 border-l border-ink-600 pl-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="focusable text-mist-500 hover:text-accent-300 transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="focusable text-mist-500 hover:text-accent-300 transition-colors"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </nav>

        <button
          type="button"
          className="focusable flex h-9 w-9 items-center justify-center border border-ink-600 text-mist-300 md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-ink-600 bg-ink-950/98 md:hidden" aria-label="Mobile">
          <div className="site-container flex flex-col py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="focusable border-b border-ink-700/60 py-3 font-mono text-xs tracking-[0.16em] uppercase text-mist-300 last:border-b-0 hover:text-accent-300"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex items-center gap-5 pt-4">
              <a href={profile.github} target="_blank" rel="noreferrer noopener" className="focusable flex items-center gap-2 text-mist-400 text-xs">
                <Github size={15} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="focusable flex items-center gap-2 text-mist-400 text-xs">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
