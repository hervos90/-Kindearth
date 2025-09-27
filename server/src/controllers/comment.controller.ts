import { Request, Response } from 'express';
import { CommentService } from '../services/comment.service';
import {  comment, CommentDTO } from '../dtos/comment.dto';


const commentService = new CommentService();
export const getCommentsByPost = async (req: Request, res: Response) => {
  try {
    const postId = Number(req.params.postId);
    const comments = await commentService.getCommentsByPost(postId);
    res.json(comments);
  } catch (error: any) {
    // console.log(error);
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getCommentById = async (req: Request, res: Response) => {
  try {
     console.log("hervos");
    const id = Number(req.params.id);
    const comments = await commentService.getCommentById(id);
   console.log(comments);
    res.json(comments);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createComment = async (req: Request, res: Response) => {

   if (!req.body) {
      return res.status(400).json({ error: "req.body is undefined" });
    }


  try {
    // Récupère les infos du post
    const {content, postId, parentId } = req.body;
    const commentData = {
      content,
      postId,
      userId: 39, // à adapter selon l'utilisateur connecté
      parentId,
    };

    const newType  = await commentService.createComment(commentData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateComment = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = comment.parse(req.body);
    const newComment = await commentService.updateComment(id, validatedData);
    res.status(200).json(newComment);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteComment = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const comment = await commentService.deleteComment(id)
    res.status(201).json(comment);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
