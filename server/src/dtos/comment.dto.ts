import { z } from 'zod';

export const comment = z.object({
  content:     z.string(),
  userId:      z.int(),
  postId:      z.int(),
  parentId:    z.int(),
});

export type CommentDTO = z.infer<typeof comment>;


