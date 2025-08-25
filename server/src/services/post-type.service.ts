import prisma from '../database/prisma';
import { IPostTypeService } from '../interfaces/post-type.interface';
import { PostTypeRepository } from '../repositories/post-type.repository';
import { PostTypeDTO } from '../dtos/post-type.dto';


export class PostTypeService implements IPostTypeService {

  private postTypeRepository = new PostTypeRepository();

  getPostTypeById = async (id: number) => 
    this.postTypeRepository.findById(id);
   
  createPostType = async (data: PostTypeDTO) =>
    this.postTypeRepository.create(data)

  updatePostType = async (id: number, data: PostTypeDTO) => 
  this.postTypeRepository.update(id, data);
   
  getAllPostTypes = async () => 
    this.postTypeRepository.getAllPostTypes();
   
  deletePostType = async (id: number) => 
   this.postTypeRepository.delete(id);

}
   



