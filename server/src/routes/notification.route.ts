import { Router } from 'express';
import * as notificationServices from '../controllers/notification.controller';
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

router.get('/notifications', notificationServices.getNotifications);
router.get('/notifications/:id', validationId(idSchema), notificationServices.getNotificationById);
router.put('/notifications/:id', validationId(idSchema), notificationServices.updateNotification);
router.delete('/notifications/:id', notificationServices.deleteNotification);
router.post('/notifications', notificationServices.createNotification);

export default router;
