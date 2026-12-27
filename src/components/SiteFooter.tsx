import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/profile';

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-700 bg-ink-900">
      <div className="site-container flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-mist-600">
            {profile.name} — {profile.location}
          </p>
          <p className="mt-2 text-xs text-mist-700">
            Built with care. No invented statistics — only documented work.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${profile.email}`}
            className="focusable font-mono text-[11px] tracking-[0.14em] uppercase text-mist-500 hover:text-accent-300 transition-colors"
          >
            Email
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="focusable font-mono text-[11px] tracking-[0.14em] uppercase text-mist-500 hover:text-accent-300 transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="focusable font-mono text-[11px] tracking-[0.14em] uppercase text-mist-500 hover:text-accent-300 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="focusable flex h-9 w-9 items-center justify-center border border-ink-600 text-mist-400 hover:border-accent-700 hover:text-accent-300 transition-colors"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
