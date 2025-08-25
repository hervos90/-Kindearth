import prisma from '../database/prisma';
import { Media } from '../generated/prisma';
import { MediaDTO } from '../dtos/media.dto';


export class MediaRepository {

  async findById(id: number): Promise<Media | null> {
    return prisma.media.findUnique({ where: { id } });
  }

  getAllMedias = async () => {
    return prisma.media.findMany();
  }

   async update(id: number, data: MediaDTO): Promise<Media> {
    return prisma.media.update({ where: { id }, data });
  }

 async create(data: MediaDTO): Promise<Media> {
    return prisma.media.create({ data });
  }

  async delete(id:number): Promise<Media> {
    return prisma.media.delete({ where: { id }});
  }

}

