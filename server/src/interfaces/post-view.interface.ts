import { PostView } from '../generated/prisma';
import { PostViewDTO } from '../dtos/post-view.dto';

export interface IPostViewService{
    getPostViewById(id: number): Promise<PostView | null>;
    createPostView(data: PostViewDTO): Promise<PostView>;
    updatePostView(id: number, data: PostViewDTO): Promise<PostView | null>;
    getAllPostViews():Promise<PostView[] | null>;
    deletePostView(id: number): Promise<PostView>;
}