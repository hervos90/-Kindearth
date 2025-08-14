import { z } from 'zod';
 
 export const share = z.object({
   userId:            z.int(),
   postId:            z.int(),
   targetUserId:      z.int().nullable(),
   message:           z.string().nullable()
 });
 
 export type ShareDTO = z.infer<typeof share>;
 
 