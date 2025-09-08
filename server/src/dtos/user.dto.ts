import { boolean, z } from 'zod';
import { Gender} from '../generated/prisma';
const genderEnum = z.enum([Gender.MALE, Gender.FEMALE]);

const emailSchema = z.string().email({
  message: "Adresse e-mail invalide.",
});

export const user = z.object({
  firstName:         z.string().nullable().optional(),
  userName:          z.string(),
  name:              z.string().nullable().optional(),
  email:             emailSchema,
  password:          z.string().nullable().optional(),
  profilePicture:    z.string().nullable().optional(),
  dateOfBirth:       z.string()
                       .refine(val => /^\d{4}-\d{2}-\d{2}$/.test(val), { message: "Date de naissance invalide, format attendu YYYY-MM-DD" })
                       .transform(val => new Date(val)).optional(),
  registrationDate:  z.string()
                       .refine(val => !isNaN(Date.parse(val)), { message: "Date d'inscription invalide" })
                       .transform(val => new Date(val)),
  gender:            genderEnum.nullable().optional(),
  country:           z.string(),
  language:          z.string(),
  biography:         z.string().optional(),
  googleId:          z.string().optional(),
  is2FAEnabled:      z.boolean().optional(),
  twoFactorCode:     z.string().optional(),
  twoFactorExpires:  z.string()
                       .refine(val => !isNaN(Date.parse(val)))
                       .transform(val => new Date(val)),
  isEnable:            z.boolean(),
  isEmailVerified:            z.boolean(),
});


export type UserDTO = z.infer<typeof user>;