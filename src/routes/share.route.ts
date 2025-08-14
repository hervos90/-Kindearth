import { Router } from 'express';
import * as shareServices from '../controllers/share.controller';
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

router.get('/shares', shareServices.getShares);
router.get('/shares/:id', validationId(idSchema), shareServices.getShareById);
router.put('/shares/:id', validationId(idSchema), shareServices.updateShare);
router.delete('/shares/:id', shareServices.deleteShare);
router.post('/shares', shareServices.createShare);

export default router;
