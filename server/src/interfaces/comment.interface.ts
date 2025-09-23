import { Comment } from '../generated/prisma';
import { CommentDTO } from '../dtos/comment.dto';

export interface ICommentService{
    getCommentById(id: number): Promise<Comment | null>;
    createComment(data: CommentDTO): Promise<Comment>;
    updateComment(id: number, data: CommentDTO): Promise<Comment | null>;
    getCommentsByPost(postId: number):Promise<Comment[] | null>;
    deleteComment(id: number): Promise<Comment>;
}