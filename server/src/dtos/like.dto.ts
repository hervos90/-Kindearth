 import { z } from 'zod';
 
 export const like = z.object({
   userId:       z.int(),
   postId:       z.int().nullable(),
   commentId:    z.int().nullable(),
   isLike:       z.boolean()  
 });
 
 export type LikeDTO = z.infer<typeof like>;
 
 