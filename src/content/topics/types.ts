import type { z } from 'zod';
import type { topicSchema } from '../schema';

/** Authoring type for topics (defaults applied when the registry parses them). */
export type TopicInput = z.input<typeof topicSchema>;
