import { boolean, z } from 'zod';

export const userOtp = z.object({
  twoFactorCode:          z.string().nullable(),
  twoFactorExpires:       z.string().nullable(),
  isEmailVerified:        z.boolean(),
  isEnable:               z.boolean(),
});


export type UserOtpDTO = z.infer<typeof userOtp>;
