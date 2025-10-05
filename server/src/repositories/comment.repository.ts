import prisma from '../database/prisma';
import { Comment } from '../generated/prisma';
import { CommentDTO } from '../dtos/comment.dto';
import { user } from '../dtos/user.dto';


export class CommentRepository {

  async findById(id: number): Promise<Comment | null> {
    return prisma.comment.findUnique({
      where: { id }, // pour avoir les + récents d'abord
      include: { 
        replies:{
          orderBy: { createdAt: "asc" }, // pour avoir les + anciens d'abord
          include: {
            user: {
              select: { userName: true, profilePicture: true},
            },
            like: {
              where: { userId:39 },          // filtre les likes de CE user
              select: { isLike: true },
            },
            _count: {
              select: {
                like: true,
              },
            },
          }
        },
        user: {
          select: { userName: true, profilePicture: true},
        },
        like: {
          where: { userId:39 },          // filtre les likes de CE user
          select: { isLike: true },
        },
        _count: {
          select: {
            like: true,
            replies: true,
          },
        },
      }
    });
  }


  async findByPostId(postId: number): Promise<Comment[] | null>{
    return prisma.comment.findMany({
      where: { postId , parentId: null },
      orderBy: { createdAt: "desc" }, // pour avoir les + récents d'abord
      include: { 
        replies:{
          orderBy: { createdAt: "desc" }, // pour avoir les + anciens d'abord
          include: {
            user: {
              select: { userName: true, profilePicture: true},
            },
            like: {
              where: { userId:39 },          // filtre les likes de CE user
              select: { isLike: true },
            },
            _count: {
              select: {
                like: true,
              },
            },
          }
        },
        user: {
          select: { userName: true, profilePicture: true},
        },
        like: {
          // where: { userId:39 },          // filtre les likes de CE user
          select: { isLike: true },
        },
        _count: {
          select: {
            like: true,
            replies: true,
          },
        },
      }
    });
  }

  async update(id: number, data: CommentDTO): Promise<Comment> {
    return prisma.comment.update({ where: { id }, data });
  }

  async create(data: CommentDTO): Promise<Comment> {
    return prisma.comment.create({
      data,
      include: {
        user: true,
        like: true,       // inclut les infos de l'auteur
        _count: {          // pour récupérer le nombre de likes et replies
          select: { like: true, replies: true },
        }    // si tu veux récupérer directement les replies
      },
    });
  }

  async delete(id:number): Promise<Comment> {
    return prisma.comment.delete({ where: { id }});
  }

}

