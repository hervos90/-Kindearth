import prisma from '../database/prisma';
import { PostCategory } from '../generated/prisma';
import { PostCategoryDTO } from '../dtos/post-category.dto';



export class PostCategoryRepository {

  async findById(id: number): Promise<PostCategory | null> {
    return prisma.postCategory.findUnique({ where: { id } });
  }

  getAllPostCategories = async () => {
    return prisma.postCategory.findMany();
  }

   async update(id: number, data: PostCategoryDTO): Promise<PostCategory> {
    return prisma.postCategory.update({ where: { id }, data });
  }

 async create(data: PostCategoryDTO): Promise<PostCategory> {
    return prisma.postCategory.create({ data });
  }

  async delete(id:number): Promise<PostCategory> {
    return prisma.postCategory.delete({ where: { id }});
  }

}

