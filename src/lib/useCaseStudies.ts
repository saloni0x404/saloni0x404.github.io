import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import type { CaseStudy } from './caseStudyTypes';
import { caseStudiesFallback } from '@/data/caseStudiesFallback';

export function useCaseStudies() {
  const [studies, setStudies] = useState<CaseStudy[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (!supabase) {
      setStudies(caseStudiesFallback);
      return;
    }
    supabase
      .from('case_studies')
      .select('*')
      .order('position', { ascending: true })
      .then(({ data, error: err }) => {
        if (!active) return;
        if (err || !data || data.length === 0) {
          setError(err?.message ?? 'No case studies found.');
          setStudies(caseStudiesFallback);
        } else {
          setStudies(data as CaseStudy[]);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return { studies, error };
}
