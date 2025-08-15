import prisma from '../database/prisma';
import { PostView } from '../generated/prisma';
import { PostViewDTO } from '../dtos/post-view.dto';


export class PostViewRepository {

  async findById(id: number): Promise<PostView | null> {
    return prisma.postView.findUnique({ where: { id } });
  }

  getAllPostViews = async () => {
    return prisma.postView.findMany();
  }

   async update(id: number, data: PostViewDTO): Promise<PostView> {
    return prisma.postView.update({ where: { id }, data });
  }

 async create(data: PostViewDTO): Promise<PostView> {
    return prisma.postView.create({ data });
  }

  async delete(id:number): Promise<PostView> {
    return prisma.postView.delete({ where: { id }});
  }

}

