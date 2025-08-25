import { INotificationService } from '../interfaces/notification.interface';
import { NotificationRepository } from '../repositories/notification.repository';
import { NotificationDTO } from '../dtos/notification.dto';


export class NotificationService implements INotificationService {

  private notificationRepository = new NotificationRepository();

  getNotificationById = async (id: number) => 
    this.notificationRepository.findById(id);
   
  createNotification = async (data: NotificationDTO) =>
    this.notificationRepository.create(data)

  updateNotification = async (id: number, data: NotificationDTO) => 
  this.notificationRepository.update(id, data);
   
  getAllNotifications = async () => 
    this.notificationRepository.getAllNotifications();
   
  deleteNotification = async (id: number) => 
   this.notificationRepository.delete(id);

}
   



