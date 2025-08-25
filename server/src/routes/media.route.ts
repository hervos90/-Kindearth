import { Router } from 'express';
import * as mediaServices from '../controllers/media.controller';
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

router.get('/medias', mediaServices.getMedias);
router.get('/medias/:id', validationId(idSchema), mediaServices.getMediaById);
router.put('/medias/:id', validationId(idSchema), mediaServices.updateMedia);
router.delete('/medias/:id', mediaServices.deleteMedia);
router.post('/medias', mediaServices.createMedia);

export default router;
