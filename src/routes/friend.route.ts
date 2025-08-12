import { Router } from 'express';
import * as friendServices from '../controllers/friend.controller';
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

router.get('/friends', friendServices.getFriends);
router.get('/friends/:id', validationId(idSchema), friendServices.getFriendById);
router.put('/friends/:id', validationId(idSchema), friendServices.updateFriend);
router.delete('/friends/:id', friendServices.deleteFriend);
router.post('/friends', friendServices.createFriend);

export default router;
