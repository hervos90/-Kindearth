import prisma from '../database/prisma';
import { DailyMessage } from '../generated/prisma';
import { DailyMessageDTO } from '../dtos/daily-message.dto';


export class DailyMessageRepository {

  async findById(id: number): Promise<DailyMessage | null> {
    return prisma.dailyMessage.findUnique({ where: { id } });
  }

  getAllDailyMessages = async () => {
    return prisma.dailyMessage.findMany({
        include: {
            user: {
              select: { userName: true, profilePicture: true},
            },
            DailyMessageRead: {
              where: { userId:39 },          // filtre les likes de CE user
              select: { isRead: true },
            },
          }
  });
  }

   async update(id: number, data: DailyMessageDTO): Promise<DailyMessage> {
    return prisma.dailyMessage.update({ where: { id }, data });
  }

 async create(data: DailyMessageDTO): Promise<DailyMessage> {
    return prisma.dailyMessage.create({ data });
  }

  async delete(id:number): Promise<DailyMessage> {
    return prisma.dailyMessage.delete({ where: { id }});
  }

}

