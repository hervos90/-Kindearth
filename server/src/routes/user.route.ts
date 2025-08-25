import { Router } from 'express';
import * as userServices from '../controllers/user.controller';
import { validationId } from '../middlewares/validation.middleware';
import { z } from 'zod';
const router = Router();

const idSchema = z.object({
//   id: z.string().regex(/^\d+$/, "L'id doit être un nombre"),
 id: z
    .string()
    .refine((val) => !isNaN(Number(val)), {
      message: "L'id doit être un nombre valide",
    }),
});

router.get('/users', userServices.getUsers);
router.get('/users/:id', validationId(idSchema), userServices.getUserById);
router.put('/users/:id', validationId(idSchema), userServices.updateUser);
router.delete('/users/:id', userServices.deleteUser);
router.post('/users', userServices.createUser);

export default router;
