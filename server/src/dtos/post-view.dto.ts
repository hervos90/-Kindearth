
import { z } from 'zod';
import { Gender} from '../generated/prisma';
const genderEnum = z.enum([Gender.MALE, Gender.FEMALE]);

export const postView = z.object({
  userId:            z.int(),
  postId:            z.int()
});

export type PostViewDTO = z.infer<typeof postView>;

