import { z } from 'zod';

export const friend = z.object({

  senderId:      z.int(),
  receiverId:    z.int(),
  status:        z.string(),
  acceptedAt:    z.string()
                       .refine(val => /^\d{4}-\d{2}-\d{2}$/.test(val), { message: "Date d'acceptation, format attendu YYYY-MM-DD" })
                       .transform(val => new Date(val)),
  rejectedAt :   z.string()
                       .refine(val => /^\d{4}-\d{2}-\d{2}$/.test(val), { message: "Date de rejet, format attendu YYYY-MM-DD" })
                       .transform(val => new Date(val)),

});

export type FriendDTO = z.infer<typeof friend>;