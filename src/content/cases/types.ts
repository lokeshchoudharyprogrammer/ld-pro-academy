import type { z } from 'zod';
import type { caseStudySchema } from '../schema';

export type CaseInput = z.input<typeof caseStudySchema>;

/** Catalogue entry for every planned case study (authored or not). */
export interface CaseCatalogueEntry {
  number: number;
  title: string;
  industry: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  teaser: string;
  /** Present when the full interactive scenario is authored. */
  caseId?: string;
}
