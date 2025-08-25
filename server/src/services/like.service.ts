import { ILikeService } from '../interfaces/like.interface';
import { LikeRepository } from '../repositories/like.repository';
import { LikeDTO } from '../dtos/like.dto';


export class LikeService implements ILikeService {

  private likeRepository = new LikeRepository();

  getLikeById = async (id: number) => 
    this.likeRepository.findById(id);
   
  createLike = async (data: LikeDTO) =>
    this.likeRepository.create(data)

  updateLike = async (id: number, data: LikeDTO) => 
    this.likeRepository.update(id, data);
   
  getAllLikes = async () => 
    this.likeRepository.getAllLikes();
   
  deleteLike = async (id: number) => 
    this.likeRepository.delete(id);

}
   



