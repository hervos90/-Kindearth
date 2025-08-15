import { Like } from '../generated/prisma';
import { LikeDTO } from '../dtos/like.dto';

export interface ILikeService{
    getLikeById(id: number): Promise<Like | null>;
    createLike(data: LikeDTO): Promise<Like>;
    updateLike(id: number, data: LikeDTO): Promise<Like | null>;
    getAllLikes():Promise<Like[] | null>;
    deleteLike(id: number): Promise<Like>;
}