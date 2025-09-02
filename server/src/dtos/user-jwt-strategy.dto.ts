import { boolean, z } from 'zod';


export const userJWT = z.object({

  id:              z.number(),
  email:             z.string().email()
});


export type UserJWTDTO = z.infer<typeof userJWT>;