 import { z } from 'zod';
 
 export const message = z.object({
   content:         z.string().nullable(),
   senderId:        z.int(),
   receiverId:      z.int(),
   isRead:          z.boolean() 
 });
 
 export type MessageDTO = z.infer<typeof message>;
 
 
 
 
 
 