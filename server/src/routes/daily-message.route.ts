import { Router } from 'express';
import * as dailyMessageController from '../controllers/daily-message.controller';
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

router.get('/daily-messages', dailyMessageController.getDailyMessages);
router.get('/daily-messages/:id', validationId(idSchema), dailyMessageController.getDailyMessageById);
router.put('/daily-messages/:id', validationId(idSchema), dailyMessageController.updateDailyMessage);
router.delete('/daily-messages/:id', validationId(idSchema), dailyMessageController.deleteDailyMessage);
router.post('/daily-messages', dailyMessageController.createDailyMessage);

export default router;
