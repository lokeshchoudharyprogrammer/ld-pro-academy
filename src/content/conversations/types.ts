import type { z } from 'zod';
import type { conversationSchema } from '../schema';

export type ConversationInput = z.input<typeof conversationSchema>;
