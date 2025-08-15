import prisma from '../database/prisma';
import { Like } from '../generated/prisma';
import { LikeDTO } from '../dtos/like.dto';


export class LikeRepository {

  async findById(id: number): Promise<Like | null> {
    return prisma.like.findUnique({ where: { id } });
  }

  getAllLikes = async () => {
    return prisma.like.findMany();
  }

   async update(id: number, data: LikeDTO): Promise<Like> {
    return prisma.like.update({ where: { id }, data });
  }

 async create(data: LikeDTO): Promise<Like> {
    return prisma.like.create({ data });
  }

  async delete(id:number): Promise<Like> {
    return prisma.like.delete({ where: { id }});
  }

}

