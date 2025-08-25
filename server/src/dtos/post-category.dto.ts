import { z } from 'zod';

export const postCategory = z.object({
  code: z.string(),
  name: z.string(),
});

export type PostCategoryDTO = z.infer<typeof postCategory>;