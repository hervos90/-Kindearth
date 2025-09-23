import { ICommentService } from '../interfaces/comment.interface';
import { CommentRepository } from '../repositories/comment.repository';
import { CommentDTO } from '../dtos/comment.dto';


export class CommentService implements ICommentService {

  private commentRepository = new CommentRepository();

  getCommentById = async (id: number) => 
    this.commentRepository.findById(id);
   
  createComment = async (data: CommentDTO) =>
    this.commentRepository.create(data)

  updateComment = async (id: number, data: CommentDTO) => 
  this.commentRepository.update(id, data);
   
  getCommentsByPost = async (postId: number) => 
    this.commentRepository.getCommentsByPost(postId);
   
  deleteComment = async (id: number) => 
   this.commentRepository.delete(id);

}
   



