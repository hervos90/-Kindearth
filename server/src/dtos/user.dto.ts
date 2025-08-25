import { z } from 'zod';
import { Gender} from '../generated/prisma';
const genderEnum = z.enum([Gender.MALE, Gender.FEMALE]);

export const user = z.object({
  firstName:         z.string(),
  name:              z.string(),
  email:             z.string().email(),
  password:          z.string(),
  profilePicture:    z.string(),
  dateOfBirth:       z.string()
                       .refine(val => /^\d{4}-\d{2}-\d{2}$/.test(val), { message: "Date de naissance invalide, format attendu YYYY-MM-DD" })
                       .transform(val => new Date(val)),
  registrationDate:  z.string()
                       .refine(val => !isNaN(Date.parse(val)), { message: "Date d'inscription invalide" })
                       .transform(val => new Date(val)),
  gender:            genderEnum,
  country:           z.string(),
  language:          z.string(),
  biography:         z.string(),
  status:            z.boolean(),
});


export type UserDTO = z.infer<typeof user>;