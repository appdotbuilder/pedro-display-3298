import { z } from 'zod';

// Simple name response schema
export const nameResponseSchema = z.object({
  name: z.string(),
});

export type NameResponse = z.infer<typeof nameResponseSchema>;