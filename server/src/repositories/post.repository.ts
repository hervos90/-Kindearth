import prisma from '../database/prisma';
import { Post } from '../generated/prisma';
import { PostDTO } from '../dtos/post.dto';


export class PostRepository {

  async findById(id: number): Promise<Post | null> {
    return prisma.post.findUnique({ where: { id } });
  }

  getAllPosts = async () => {
    return prisma.post.findMany({
      include: {
        author: {
          select: { 
            userName: true,
            profilePicture: true
          },
        },
        media: {
          select: {
            url: true
          }
        },
        like: {
          where: { userId:39 },          // filtre les likes de CE user
          select: { isLike: true },
        },
        _count: {
          select: {
            comment: true,
            like: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async update(id: number, data: PostDTO): Promise<Post> {
    return prisma.post.update({ where: { id }, data });
  }

 async create(data: PostDTO): Promise<Post> {
    return prisma.post.create({ data });
  }

  async delete(id:number): Promise<Post> {
    return prisma.post.delete({ where: { id }});
  }

}

