
import { z } from 'zod';

export const post = z.object({
  content:         z.string().nullable(),
  authorId:        z.int(),
  postTypeId:      z.int(),
  postCategoryId:  z.int()
});

export type PostDTO = z.infer<typeof post>;

