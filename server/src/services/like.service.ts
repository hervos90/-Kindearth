import { ILikeService } from '../interfaces/like.interface';
import { LikeRepository } from '../repositories/like.repository';
import { LikeDTO } from '../dtos/like.dto';


export class LikeService implements ILikeService {

  private likeRepository = new LikeRepository();

  getLikeById = async (id: number) => 
    this.likeRepository.findById(id);

  getLikeByPostIdAndUserId = async (postId: number, userId: number) => 
    this.likeRepository.findByPostIdAndUserId(postId, userId);

  getLikeByCommentIdAndUserId = async (commentId: number, userId: number) => 
    this.likeRepository.findByCommentIdAndUserId(commentId, userId);
   
  createLike = async (data: LikeDTO) =>
    this.likeRepository.create(data)

  updateLike = async (id: number, data: LikeDTO) => 
    this.likeRepository.update(id, data);
   
  getAllLikes = async () => 
    this.likeRepository.getAllLikes();
   
  deleteLike = async (id: number) => 
    this.likeRepository.delete(id);

   deleteLikeByCommentIdAndUserId = async (commentId: number, userId: number) => 
    this.likeRepository.deleteByCommentIdAndUserId(commentId, userId);

   deleteLikeByPostIdAndUserId = async (postId: number, userId: number) => 
    this.likeRepository.deleteByPostIdAndUserId(postId, userId);

}
   



