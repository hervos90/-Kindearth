import { PostCategory } from '../generated/prisma';
import { PostCategoryDTO } from '../dtos/post-category.dto';

export interface IPostCategoryService{
  getPostCategoryById(id: number): Promise<PostCategory | null>;
  createPostCategory(data: PostCategoryDTO): Promise<PostCategory>;
  updatePostCategory(id: number, data: PostCategoryDTO): Promise<PostCategory | null>;
  getAllPostCategories():Promise<PostCategory[] | null>;
  deletePostCategory(id: number): Promise<PostCategory>;

}