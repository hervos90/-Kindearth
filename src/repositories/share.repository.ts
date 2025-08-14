import prisma from '../database/prisma';
import { Share } from '../generated/prisma';
import { ShareDTO } from '../dtos/share.dto';


export class ShareRepository {

  async findById(id: number): Promise<Share | null> {
    return prisma.share.findUnique({ where: { id } });
  }

  getAllShares = async () => {
    return prisma.share.findMany();
  }

   async update(id: number, data: ShareDTO): Promise<Share> {
    return prisma.share.update({ where: { id }, data });
  }

 async create(data: ShareDTO): Promise<Share> {
    return prisma.share.create({ data });
  }

  async delete(id:number): Promise<Share> {
    return prisma.share.delete({ where: { id }});
  }

}

