import prisma from '../database/prisma';
import { PostType } from '../generated/prisma';
import { PostTypeDTO } from '../dtos/post-type.dto';


export class PostTypeRepository {
  async findById(id: number): Promise<PostType | null> {
    return prisma.postType.findUnique({ where: { id } });
  }

  getAllPostTypes = async () => {
    return prisma.postType.findMany();
  }

   async update(id: number, data: PostTypeDTO): Promise<PostType> {
    return prisma.postType.update({ where: { id }, data });
  }

 async create(data: PostTypeDTO): Promise<PostType> {
    return prisma.postType.create({ data });
  }

  async delete(id:number): Promise<PostType> {
    return prisma.postType.delete({ where: { id }});
  }

}

