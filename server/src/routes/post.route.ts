import { Router } from 'express';
import * as postServices from '../controllers/post.controller';
import upload from '../middlewares/upload.middleware';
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

router.get('/posts', postServices.getPosts);
router.get('/posts/:id', validationId(idSchema), postServices.getPostById);
router.put('/posts/:id', validationId(idSchema), postServices.updatePost);
router.delete('/posts/:id', postServices.deletePost);
router.post('/posts', upload.array('images'), postServices.createPost);

export default router;
