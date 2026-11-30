import type { z } from 'zod';
import type { questionSchema } from '../schema';

type QuestionInput = z.input<typeof questionSchema>;

/** Path-level questions used only in final assessments (in addition to topic questions). */
export const PATH_FINAL_QUESTIONS: Record<string, QuestionInput[]> = {};
