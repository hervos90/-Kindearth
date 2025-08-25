import { PostType } from '../generated/prisma';
import { PostTypeDTO } from '../dtos/post-type.dto';

export interface IPostTypeService{
    getPostTypeById(id: number): Promise<PostType | null>;
    createPostType(data: PostTypeDTO): Promise<PostType>;
    updatePostType(id: number, data: PostTypeDTO): Promise<PostType | null>;
    getAllPostTypes():Promise<PostType[] | null>;
    deletePostType(id: number): Promise<PostType>;
}