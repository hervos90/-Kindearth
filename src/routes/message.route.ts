import { Router } from 'express';
import * as messageServices from '../controllers/message.controller';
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

router.get('/messages', messageServices.getMessages);
router.get('/messages/:id', validationId(idSchema), messageServices.getMessageById);
router.put('/messages/:id', validationId(idSchema), messageServices.updateMessage);
router.delete('/messages/:id', messageServices.deleteMessage);
router.post('/messages', messageServices.createMessage);

export default router;
