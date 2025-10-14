 import { z } from 'zod';
 
 export const message = z.object({
   content:         z.string().min(1).max(300),
   dateSend:        z.date(),
   userId:          z.int()
 });
 
 export type DailyMessageDTO = z.infer<typeof message>;
 
 
 
 
 
 