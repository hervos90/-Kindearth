import { z } from 'zod';
import { Status} from '../generated/prisma';
const statusEnum = z.enum([Status.PENDING, Status.ACCEPTED, Status.REJECTED]);

export const friend = z.object({

  senderId:      z.int(),
  receiverId:    z.int(),
  status:        statusEnum,
  acceptedAt:     z.string()
                        .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Date d'acceptation, format attendu YYYY-MM-DD" })
                        .transform(val => new Date(val))
                        .nullable()
                        .optional()
,
  rejectedAt :   z.string()
                        .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Date d'acceptation, format attendu YYYY-MM-DD" })
                        .transform(val => new Date(val))
                        .nullable()
                        .optional()
});

export type FriendDTO = z.infer<typeof friend>;