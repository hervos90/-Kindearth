import { Router } from 'express';
import * as likeServices from '../controllers/like.controller';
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

router.get('/likes', likeServices.getLikes);
router.get('/likes/:id', validationId(idSchema), likeServices.getLikeById);
router.put('/likes/:id', validationId(idSchema), likeServices.updateLike);
router.delete('/likes/:id', likeServices.deleteLike);
router.post('/likes', likeServices.createLike);

export default router;
