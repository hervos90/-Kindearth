import { z } from 'zod';

export const postType = z.object({
  code: z.string(),
  name: z.string(),
});

export type PostTypeDTO = z.infer<typeof postType>;