import { IPostService } from '../interfaces/post.interface';
import { PostRepository } from '../repositories/post.repository';
import { PostDTO } from '../dtos/post.dto';


export class PostService implements IPostService {

  private postRepository = new PostRepository();

  getPostById = async (id: number) => 
    this.postRepository.findById(id);
   
  createPost = async (data: PostDTO) =>
    this.postRepository.create(data)

  updatePost = async (id: number, data: PostDTO) => 
  this.postRepository.update(id, data);
   
  getAllPosts = async () => 
    this.postRepository.getAllPosts();
   
  deletePost = async (id: number) => 
   this.postRepository.delete(id);

}
   



