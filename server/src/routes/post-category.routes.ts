import { Router } from 'express';
import { getPostCategories, createPostCategory, updatePostCategory, deletePostCategory, getPostCategoryById } from '../controllers/post-category.controller';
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


router.get('/post-categories', getPostCategories);
router.get('/post-categories/:id', validationId(idSchema), getPostCategoryById);
router.put('/post-categories/:id', validationId(idSchema), updatePostCategory);
router.delete('/post-categories/:id', deletePostCategory);
router.post('/post-categories', createPostCategory);

export default router;
