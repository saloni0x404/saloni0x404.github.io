import type { CaseStudy } from '@/lib/caseStudyTypes';

const palette = ['accent', 'term', 'warn', 'danger'] as const;
const hex = {
  accent: { fg: '#7deef7', bg: 'rgba(46,200,221,0.09)', border: 'rgba(46,200,221,0.35)' },
  term: { fg: '#6fd88a', bg: 'rgba(76,191,109,0.09)', border: 'rgba(76,191,109,0.35)' },
  warn: { fg: '#e2b34a', bg: 'rgba(226,179,74,0.09)', border: 'rgba(226,179,74,0.35)' },
  danger: { fg: '#e3707d', bg: 'rgba(207,80,96,0.09)', border: 'rgba(207,80,96,0.35)' },
} as const;

interface ProjectCoverProps {
  study: CaseStudy;
  index: number;
  className?: string;
}

/*
 * Consistent, generative project cover — a monitor-style panel keyed to the
 * project's domain instead of a stock screenshot. No fabricated evidence.
 */
export function ProjectCover({ study, index, className = '' }: ProjectCoverProps) {
  const p = palette[index % palette.length];
  const c = hex[p];
  const stamp = study.slug.toUpperCase().replace(/-/g, '_');

  return (
    <div
      aria-hidden="true"
      className={`grid-texture relative aspect-[16/9] w-full overflow-hidden border-b border-ink-600 bg-ink-900 ${className}`}
    >
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: c.border }} />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ background: c.fg, opacity: 0.8 }} />
          <span className="h-2 w-2 rounded-full bg-ink-600" />
          <span className="h-2 w-2 rounded-full bg-ink-600" />
        </div>
        <span className="font-mono text-[10px] tracking-[0.2em] text-mist-700">
          {stamp}
        </span>
      </div>

      <div className="absolute inset-0 flex items-center justify-center px-8 pt-6">
        {index % 4 === 0 ? (
          <AlertPanel color={c} />
        ) : index % 4 === 1 ? (
          <SpikePanel color={c} />
        ) : index % 4 === 2 ? (
          <StreamPanel color={c} />
        ) : (
          <WatchPanel color={c} />
        )}
      </div>
    </div>
  );
}

interface PanelColor {
  fg: string;
  bg: string;
  border: string;
}

function AlertPanel({ color }: { color: PanelColor }) {
  const rows = [
    { w: '62%', r: 'CRIT' },
    { w: '78%', r: 'MED' },
    { w: '45%', r: 'LOW' },
    { w: '70%', r: 'MED' },
  ];
  return (
    <div className="w-full max-w-sm space-y-2">
      {rows.map((row, i) => (
        <div
          key={i}
          className="flex items-center gap-3 border bg-ink-850/80 px-3 py-2"
          style={{ borderColor: color.border }}
        >
          <span
            className="font-mono text-[9px] px-1.5 py-0.5 border"
            style={{ color: color.fg, borderColor: color.border, background: color.bg }}
          >
            {row.r}
          </span>
          <span className="h-1.5 flex-1 rounded-full bg-ink-700 overflow-hidden">
            <span className="block h-full rounded-full" style={{ width: row.w, background: color.border }} />
          </span>
        </div>
      ))}
    </div>
  );
}

function SpikePanel({ color }: { color: PanelColor }) {
  const bars = [22, 30, 26, 34, 28, 33, 90, 62, 24, 30, 27, 31];
  return (
    <div className="flex h-32 w-full max-w-sm items-end gap-2 border-b border-l px-2 pb-1" style={{ borderColor: color.border }}>
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-sm"
          style={{
            height: `${h}%`,
            background: h > 60 ? color.fg : color.border,
            opacity: h > 60 ? 0.9 : 0.7,
          }}
        />
      ))}
    </div>
  );
}

function StreamPanel({ color }: { color: PanelColor }) {
  return (
    <div className="w-full max-w-sm font-mono text-[10px] leading-6">
      {[
        ['192.168.1.24', '→', '10.0.0.8:443', 'SYN'],
        ['192.168.1.24', '←', '10.0.0.8:443', 'SYN, ACK'],
        ['192.168.1.24', '→', '10.0.0.8:443', 'ACK'],
        ['192.168.1.51', '→', '10.0.0.8:22', 'RST'],
      ].map((line, i) => (
        <div key={i} className="flex gap-3 whitespace-nowrap" style={{ color: i === 3 ? color.fg : undefined }}>
          <span className="text-mist-600">{line[0]}</span>
          <span className="text-mist-700">{line[1]}</span>
          <span style={{ color: color.fg, opacity: 0.85 }}>{line[2]}</span>
          <span className="ml-auto text-mist-500">{line[3]}</span>
        </div>
      ))}
    </div>
  );
}

function WatchPanel({ color }: { color: PanelColor }) {
  const dirs = ['watched/', 'watched/reports/', 'watched/docs/'];
  return (
    <div className="w-full max-w-sm space-y-2 font-mono text-[10px]">
      {dirs.map((d, i) => (
        <div key={d} className="flex items-center gap-2 border bg-ink-850/80 px-3 py-2" style={{ borderColor: color.border }}>
          <span style={{ color: color.fg }}>●</span>
          <span className="text-mist-500">{d}</span>
          <span className="ml-auto" style={{ color: i === 1 ? color.fg : '#525c6b' }}>
            {i === 1 ? 'ENTROPY Δ' : 'STABLE'}
          </span>
        </div>
      ))}
    </div>
  );
}
