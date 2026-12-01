import type { z } from 'zod';
import type { questionSchema } from '../schema';
import { p3Finals } from './finals/p3';
import { p4Finals } from './finals/p4';
import { p5Finals } from './finals/p5';
import { p6Finals } from './finals/p6';
import { p7Finals } from './finals/p7';
import { p8Finals } from './finals/p8';
import { p9Finals } from './finals/p9';
import { p10Finals } from './finals/p10';
import { p11Finals } from './finals/p11';
import { p12Finals } from './finals/p12';

type QuestionInput = z.input<typeof questionSchema>;

/** Path-level questions used only in final assessments (in addition to topic questions). */
export const PATH_FINAL_QUESTIONS: Record<string, QuestionInput[]> = {
  'p3-action-mapping': p3Finals,
  'p4-solution-design': p4Finals,
  'p5-modalities': p5Finals,
  'p6-documentation': p6Finals,
  'p7-project-management': p7Finals,
  'p8-kickoff': p8Finals,
  'p9-smes': p9Finals,
  'p10-evaluation': p10Finals,
  'p11-senior': p11Finals,
  'p12-leadership': p12Finals,
};
