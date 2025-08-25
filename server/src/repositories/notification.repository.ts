import prisma from '../database/prisma';
import { Notification } from '../generated/prisma';
import { NotificationDTO } from '../dtos/notification.dto';


export class NotificationRepository {

  async findById(id: number): Promise<Notification | null> {
    return prisma.notification.findUnique({ where: { id } });
  }

  getAllNotifications = async () => {
    return prisma.notification.findMany();
  }

   async update(id: number, data: NotificationDTO): Promise<Notification> {
    return prisma.notification.update({ where: { id }, data });
  }

 async create(data: NotificationDTO): Promise<Notification> {
    return prisma.notification.create({ data });
  }

  async delete(id:number): Promise<Notification> {
    return prisma.notification.delete({ where: { id }});
  }

}

