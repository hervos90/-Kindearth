 import { z } from 'zod';
 
 export const message = z.object({
   content:         z.string().nullable(),
   senderId:        z.int(),
   receiverId:      z.int(),
   isRead:          z.boolean(),
   readAt:          z.string()
                      .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Date d'acceptation, format attendu YYYY-MM-DD" })
                      .transform(val => new Date(val))
                      .nullable()
                      .optional()
 });
 
 export type MessageDTO = z.infer<typeof message>;
 
 
 
 
 
 