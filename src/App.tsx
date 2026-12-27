import { useCallback, useEffect, useState } from 'react';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Experience, Education, Training } from '@/sections/Experience';
import { GitHubSection } from '@/sections/GitHubSection';
import { Contact } from '@/sections/Contact';
import { CaseStudyView } from '@/sections/CaseStudyView';
import { useCaseStudies } from '@/lib/useCaseStudies';

export default function App() {
  const { studies } = useCaseStudies();
  const [activeSlug, setActiveSlug] = useState<string | null>(() => {
    const hash = window.location.hash;
    return hash.startsWith('#/project/') ? hash.replace('#/project/', '') : null;
  });

  const openStudy = useCallback((slug: string) => {
    window.history.pushState({ caseStudy: slug }, '', `#/project/${slug}`);
    setActiveSlug(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const closeStudy = useCallback(() => {
    window.history.pushState({}, '', window.location.pathname + '#projects');
    setActiveSlug(null);
  }, []);

  useEffect(() => {
    const onPop = () => {
      const hash = window.location.hash;
      setActiveSlug(hash.startsWith('#/project/') ? hash.replace('#/project/', '') : null);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // unknown slug (or case studies not loaded yet) falls back to the home view
  const activeStudy = activeSlug
    ? studies?.find((s) => s.slug === activeSlug) ?? null
    : null;

  useEffect(() => {
    if (activeSlug && studies && !activeStudy) {
      setActiveSlug(null);
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [activeSlug, activeStudy, studies]);

  return (
    <div className="min-h-screen">
      <a
        href="#about"
        className="focusable sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-accent-600 focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:text-accent-200"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        {activeStudy ? (
          <CaseStudyView study={activeStudy} onBack={closeStudy} />
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects studies={studies} onOpen={openStudy} />
            <Experience />
            <Education />
            <Training />
            <GitHubSection />
            <Contact />
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
