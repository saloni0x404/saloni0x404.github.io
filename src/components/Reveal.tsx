import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="mb-12 sm:mb-16">
        <p className="mono-label text-accent-500 mb-3 flex items-center gap-3">
          <span className="text-mist-600">{index}</span>
          <span className="h-px w-8 bg-accent-700" aria-hidden="true" />
          {label}
        </p>
        <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-mist-50">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-mist-500 leading-relaxed">{description}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
