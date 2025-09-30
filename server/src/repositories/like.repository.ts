import prisma from '../database/prisma';
import { Like } from '../generated/prisma';
import { LikeDTO } from '../dtos/like.dto';


export class LikeRepository {

  async findById(id: number): Promise<Like | null> {
    return prisma.like.findUnique({ where: { id } });
  }

  async findByPostIdAndUserId(postId: number, userId: number): Promise<Like | null> {
    return prisma.like.findFirst({ where: { postId, userId } });
  }

   async findByCommentIdAndUserId(commentId: number, userId: number): Promise<Like | null> {    
    return prisma.like.findFirst({ where: { commentId, userId } });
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

  async deleteByPostIdAndUserId(postId:number, userId:number): Promise<Like | null> {
    const like = await prisma.like.findFirst({ where: { postId, userId} });
    if (!like) return null;
    return prisma.like.delete({ where: { id: like.id } });
  }

  async deleteByCommentIdAndUserId(commentId:number, userId:number): Promise<Like| null > {
       const like = await prisma.like.findFirst({ where: { commentId, userId} });
    if (!like) return null;
    return prisma.like.delete({ where: { id: like.id } });
  }

   async delete(id:number): Promise<Like | null > {
    return prisma.like.delete({ where: { id }});
  }

}

