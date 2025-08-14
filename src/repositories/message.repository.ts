import prisma from '../database/prisma';
import { Message } from '../generated/prisma';
import { MessageDTO } from '../dtos/message.dto';


export class MessageRepository {

  async findById(id: number): Promise<Message | null> {
    return prisma.message.findUnique({ where: { id } });
  }

  getAllMessages = async () => {
    return prisma.message.findMany();
  }

   async update(id: number, data: MessageDTO): Promise<Message> {
    return prisma.message.update({ where: { id }, data });
  }

 async create(data: MessageDTO): Promise<Message> {
    return prisma.message.create({ data });
  }

  async delete(id:number): Promise<Message> {
    return prisma.message.delete({ where: { id }});
  }

}

