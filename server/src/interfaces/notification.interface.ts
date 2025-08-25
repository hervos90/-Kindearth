import { Notification } from '../generated/prisma';
import { NotificationDTO } from '../dtos/notification.dto';

export interface INotificationService{
    getNotificationById(id: number): Promise<Notification | null>;
    createNotification(data: NotificationDTO): Promise<Notification>;
    updateNotification(id: number, data: NotificationDTO): Promise<Notification | null>;
    getAllNotifications():Promise<Notification[] | null>;
    deleteNotification(id: number): Promise<Notification>;
}