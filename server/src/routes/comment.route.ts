import { Router } from 'express';
import * as commentController from '../controllers/comment.controller';
import { validationId } from '../middlewares/validation.middleware';
import { z } from 'zod';
const router = Router();

const idSchema = z.object({
 id: z
    .string()
    .refine((val) => !isNaN(Number(val)), {
      message: "L'id doit être un nombre valide",
    }),
});


const postIdSchema = z.object({
 postId: z
    .string()
    .refine((val) => !isNaN(Number(val)), {
      message: "L'id doit être un nombre valide",
    }),
});



router.get('/comments/post/:postId',validationId(postIdSchema), commentController.getCommentsByPost);
router.get('/comments/:id', validationId(idSchema), commentController.getCommentById);
router.put('/comments/:id', validationId(idSchema), commentController.updateComment);
router.delete('/comments/:id', commentController.deleteComment);
router.post('/comments', commentController.createComment);

export default router;
