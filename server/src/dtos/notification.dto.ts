 import { z } from 'zod';
 import { NotificationType} from '../generated/prisma';
 const NotificationTypeEnum = z.enum(
    [
        NotificationType.NEW_SYSTEM_ENCOURAGEMENT,
        NotificationType.NEW_FRIEND_ENCOURAGEMENT,
        NotificationType.NEW_ANONYMOUS_ENCOURAGEMENT,
        NotificationType.NEW_MESSAGE,
        NotificationType.FRIEND_REQUEST,
        NotificationType.POST_LIKED,
        NotificationType.COMMENT_RECEIVED,
        NotificationType.SYSTEM
    ]);
 

 export const notification = z.object({
   userId:      z.int(),
   content:     z.string(),
   isRead:      z.boolean(),
   type:        NotificationTypeEnum,
   readAt:     z.string()
                    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: "Date d'acceptation, format attendu YYYY-MM-DD" })
                    .transform(val => new Date(val))
                    .nullable()
                    .optional()
 });
 
 
  export type NotificationDTO = z.infer<typeof notification>;
  
  
