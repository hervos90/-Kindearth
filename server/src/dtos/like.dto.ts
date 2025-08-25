 import { z } from 'zod';
 
 export const like = z.object({
   content:      z.string().nullable(),
   userId:       z.int(),
   postId:       z.int(),
   isLike:       z.boolean() 
 });
 
 export type LikeDTO = z.infer<typeof like>;
 
 