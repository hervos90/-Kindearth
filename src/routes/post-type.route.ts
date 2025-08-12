import { Router } from 'express';
import { getPostTypes, createPostType, updatePostType, deletePostType, getPostTypeById } from '../controllers/post-type.controller';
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

router.get('/post-types', getPostTypes);
router.get('/post-types/:id', validationId(idSchema), getPostTypeById);
router.put('/post-types/:id', validationId(idSchema), updatePostType);
router.delete('/post-types/:id', deletePostType);
router.post('/post-types', createPostType);

export default router;
