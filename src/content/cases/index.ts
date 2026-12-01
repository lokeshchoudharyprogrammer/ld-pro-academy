import type { CaseCatalogueEntry, CaseInput } from './types';
import { customerSupportCase } from './customerSupport';
import { manufacturingSafetyCase } from './manufacturingSafety';
import { bankingComplianceCase } from './bankingCompliance';
import { healthcareOnboardingCase } from './healthcareOnboarding';
import { softwareTrainingCase } from './softwareTraining';
import { retailSalesCase } from './retailSales';
import { leadershipProgramCase } from './leadershipProgram';
import { onboardingTransformationCase } from './onboardingTransformation';
import { digitalTransformationCase } from './digitalTransformation';
import { cybersecurityCase } from './cybersecurity';
import { salesEnablementCase } from './salesEnablement';
import { callCenterQualityCase } from './callCenterQuality';
import { globalRolloutCase } from './globalRollout';
import { technicalSkillsCase } from './technicalSkills';
import { orgTransformationCase } from './orgTransformation';

export const CASES: CaseInput[] = [customerSupportCase, manufacturingSafetyCase, bankingComplianceCase, healthcareOnboardingCase, softwareTrainingCase, retailSalesCase, leadershipProgramCase, onboardingTransformationCase, digitalTransformationCase, cybersecurityCase, salesEnablementCase, callCenterQualityCase, globalRolloutCase, technicalSkillsCase, orgTransformationCase];

/** All 15 planned case studies. Entries with a caseId are fully interactive. */
export const CASE_CATALOGUE: CaseCatalogueEntry[] = [
  { number: 1, title: 'Customer Support Performance Crisis', industry: 'Customer Support', difficulty: 'intermediate', teaser: 'CSAT fell from 92% to 76%. The VP wants a two-day course for 500 agents.', caseId: 'cs-customer-support' },
  { number: 2, title: 'Manufacturing Safety Training', industry: 'Manufacturing', difficulty: 'intermediate', teaser: 'Lost-time injuries doubled after a new production line opened.', caseId: 'cs-manufacturing-safety' },
  { number: 3, title: 'Banking Compliance Training', industry: 'Banking', difficulty: 'advanced', teaser: 'A regulator found AML (Anti-Money Laundering) escalation failures despite 98% course completion.', caseId: 'cs-banking-compliance' },
  { number: 4, title: 'Healthcare Staff Onboarding', industry: 'Healthcare', difficulty: 'intermediate', teaser: 'New nurses take 14 weeks to work independently; agency costs are rising.', caseId: 'cs-healthcare-onboarding' },
  { number: 5, title: 'Software Product Training', industry: 'IT & Software', difficulty: 'intermediate', teaser: 'Customers churn because they never adopt the product\'s key features.', caseId: 'cs-software-training' },
  { number: 6, title: 'Retail Sales Performance', industry: 'Retail', difficulty: 'beginner', teaser: 'Conversion rates vary 3× between stores selling the same products.', caseId: 'cs-retail-sales' },
  { number: 7, title: 'Leadership Development Program', industry: 'Financial Services', difficulty: 'advanced', teaser: 'Engagement surveys point to first-line managers; the CEO wants a leadership academy.', caseId: 'cs-leadership-program' },
  { number: 8, title: 'Employee Onboarding Transformation', industry: 'Logistics', difficulty: 'intermediate', teaser: '30% of new hires leave in their first 90 days.', caseId: 'cs-onboarding-transformation' },
  { number: 9, title: 'Digital Transformation Training', industry: 'Telecommunications', difficulty: 'advanced', teaser: 'A new CRM went live; adoption is 40% and workarounds are everywhere.', caseId: 'cs-digital-transformation' },
  { number: 10, title: 'Cybersecurity Awareness', industry: 'Financial Services', difficulty: 'intermediate', teaser: 'Phishing click rates remain at 18% after annual training.', caseId: 'cs-cybersecurity' },
  { number: 11, title: 'Sales Enablement', industry: 'IT & Software', difficulty: 'advanced', teaser: 'A new enterprise product launches in 8 weeks; reps cannot articulate its value.', caseId: 'cs-sales-enablement' },
  { number: 12, title: 'Call Center Quality Improvement', industry: 'Customer Support', difficulty: 'intermediate', teaser: 'QA scores are high but customer complaints keep rising.', caseId: 'cs-call-center-quality' },
  { number: 13, title: 'Global Learning Program Rollout', industry: 'Hospitality', difficulty: 'expert', teaser: 'Roll out a service standard across 40 countries and 12 languages.', caseId: 'cs-global-rollout' },
  { number: 14, title: 'Technical Skills Development', industry: 'Manufacturing', difficulty: 'advanced', teaser: 'Maintenance technicians must master predictive-maintenance tools.', caseId: 'cs-technical-skills' },
  { number: 15, title: 'Organization-Wide Learning Transformation', industry: 'Healthcare logistics', difficulty: 'expert', teaser: 'Rebuild L&D from an order-taking function into a performance partner.', caseId: 'cs-org-transformation' },
];
