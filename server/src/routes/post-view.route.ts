import { Router } from 'express';
import * as postViewServices from '../controllers/post-view.controller';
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

router.get('/post-views', postViewServices.getPostViews);
router.get('/post-views/:id', validationId(idSchema), postViewServices.getPostViewById);
router.put('/post-views/:id', validationId(idSchema), postViewServices.updatePostView);
router.delete('/post-views/:id', postViewServices.deletePostView);
router.post('/post-views', postViewServices.createPostView);

export default router;
