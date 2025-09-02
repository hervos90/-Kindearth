import { boolean, z } from 'zod';
import { Gender} from '../generated/prisma';
const genderEnum = z.enum([Gender.MALE, Gender.FEMALE]);

export const userRegister = z.object({
  userName:          z.string(),
  email:             z.string().email(),
  password:          z.string(),
});


export type UserRegisterDTO = z.infer<typeof userRegister>;