import { Post } from '../generated/prisma';
import { PostDTO } from '../dtos/post.dto';

export interface IPostService{
    getPostById(id: number): Promise<Post | null>;
    createPost(data: PostDTO): Promise<Post>;
    updatePost(id: number, data: PostDTO): Promise<Post | null>;
    getAllPosts():Promise<Post[] | null>;
    deletePost(id: number): Promise<Post>;
}