import { IPostViewService } from '../interfaces/post-view.interface';
import { PostViewRepository } from '../repositories/post-view.repository';
import { PostViewDTO } from '../dtos/post-view.dto';


export class PostViewService implements IPostViewService {

  private postViewRepository = new PostViewRepository();

  getPostViewById = async (id: number) => 
    this.postViewRepository.findById(id);
   
  createPostView = async (data: PostViewDTO) =>
    this.postViewRepository.create(data)

  updatePostView = async (id: number, data: PostViewDTO) => 
  this.postViewRepository.update(id, data);
   
  getAllPostViews = async () => 
    this.postViewRepository.getAllPostViews();
   
  deletePostView = async (id: number) => 
   this.postViewRepository.delete(id);

}
   



