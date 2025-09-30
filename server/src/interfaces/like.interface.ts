import { Like } from '../generated/prisma';
import { LikeDTO } from '../dtos/like.dto';

export interface ILikeService{
    getLikeById(id: number): Promise<Like | null>;
    getLikeByPostIdAndUserId(postId: number, userId: number): Promise<Like | null>;
    getLikeByCommentIdAndUserId(commentId: number, userId: number): Promise<Like | null>;
    createLike(data: LikeDTO): Promise<Like>;
    updateLike(id: number, data: LikeDTO): Promise<Like | null>;
    getAllLikes():Promise<Like[] | null>;
    deleteLike(id: number): Promise<Like | null>;
    deleteLikeByPostIdAndUserId(postId: number, userId: number): Promise<Like | null>;
    deleteLikeByCommentIdAndUserId(commentId: number, userId: number): Promise<Like | null>;

}