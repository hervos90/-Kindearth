import { boolean, z } from 'zod';
import { Gender} from '../generated/prisma';
const genderEnum = z.enum([Gender.MALE, Gender.FEMALE]);

export const userLogin = z.object({
  id:                z.number(),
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
  googleId:          z.string(),
  is2FAEnabled:      z.boolean(),
  twoFactorCode:     z.string(),
  twoFactorExpires:  z.string()
                       .refine(val => !isNaN(Date.parse(val)))
                       .transform(val => new Date(val)),
  status:            z.boolean(),
});


export type UserLoginDTO = z.infer<typeof userLogin>;