import { Router } from 'express';
import * as commentServices from '../controllers/comment.controller';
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

router.get('/comments', commentServices.getComments);
router.get('/comments/:id', validationId(idSchema), commentServices.getCommentById);
router.put('/comments/:id', validationId(idSchema), commentServices.updateComment);
router.delete('/comments/:id', commentServices.deleteComment);
router.post('/comments', commentServices.createComment);

export default router;
