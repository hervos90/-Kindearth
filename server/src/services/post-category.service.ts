import prisma from '../database/prisma';
import { IPostCategoryService } from '../interfaces/post-category.interface';
import { PostCategoryRepository } from '../repositories/post-category.repository';
import { PostCategoryDTO } from '../dtos/post-category.dto';


export class PostCategoryService implements IPostCategoryService {

  private postCategoryRepository = new PostCategoryRepository();

  getPostCategoryById = async (id: number) => 
    this.postCategoryRepository.findById(id);
   
  createPostCategory = async (data: PostCategoryDTO) =>
    this.postCategoryRepository.create(data)

  updatePostCategory = async (id: number, data: PostCategoryDTO) => 
  this.postCategoryRepository.update(id, data);
   
  getAllPostCategories = async () => 
    this.postCategoryRepository.getAllPostCategories();
   
  deletePostCategory = async (id: number) => 
   this.postCategoryRepository.delete(id);

}
   



