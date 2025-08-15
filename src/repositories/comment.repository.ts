import prisma from '../database/prisma';
import { Comment } from '../generated/prisma';
import { CommentDTO } from '../dtos/comment.dto';


export class CommentRepository {

  async findById(id: number): Promise<Comment | null> {
    return prisma.comment.findUnique({ where: { id } });
  }

  getAllComments = async () => {
    return prisma.comment.findMany();
  }

   async update(id: number, data: CommentDTO): Promise<Comment> {
    return prisma.comment.update({ where: { id }, data });
  }

 async create(data: CommentDTO): Promise<Comment> {
    return prisma.comment.create({ data });
  }

  async delete(id:number): Promise<Comment> {
    return prisma.comment.delete({ where: { id }});
  }

}

