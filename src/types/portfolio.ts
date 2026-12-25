export type Discipline = 'Identity' | 'Digital' | 'Photography' | 'Spatial';

export type FilterOption = 'All' | Discipline | 'Saved';

export interface Project {
  id: string;
  index: string;
  title: string;
  client: string;
  discipline: Discipline;
  year: string;
  location: string;
  role: string;
  deliverables: string[];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  metricValue: string;
  metricLabel: string;
  imageUrl?: string;
  imageAlt: string;
  graphicPoster?: 'grid-archive';
  featuredSpan?: 'wide' | 'standard';
  fallbackAccent: string;
}

export interface Capability {
  id: string;
  index: string;
  title: string;
  summary: string;
  timeline: string;
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface StudioMetric {
  value: string;
  label: string;
  detail: string;
}

export interface InquiryDraft {
  name: string;
  email: string;
  discipline: Discipline | 'Multidisciplinary';
  budget: string;
  message: string;
}

export interface InquiryErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type ProjectScaleId = 'focused' | 'standard' | 'flagship';

export type ProjectPaceId = 'standard' | 'accelerated';

export interface ScopeDisciplineOption {
  id: Discipline;
  label: string;
  description: string;
  baseCost: number;
  baseWeeks: number;
}

export interface ScopeScaleOption {
  id: ProjectScaleId;
  label: string;
  detail: string;
  costMultiplier: number;
  timeMultiplier: number;
}

export interface ScopeAddonOption {
  id: string;
  label: string;
  detail: string;
  cost: number;
  weeks: number;
}

export interface AppliedScopeEstimate {
  discipline: Discipline | 'Multidisciplinary';
  budget: string;
  summaryText: string;
}

