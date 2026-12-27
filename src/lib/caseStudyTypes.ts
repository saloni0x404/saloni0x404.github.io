export type CaseStudyBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; lang: string; text: string };

export interface CaseStudySection {
  heading: string;
  blocks: CaseStudyBlock[];
}

export interface CaseStudy {
  slug: string;
  position: number;
  title: string;
  summary: string;
  role: string | null;
  timeline: string | null;
  status: string | null;
  stack: string[];
  github_url: string | null;
  sections: CaseStudySection[];
  lessons: string[];
}
