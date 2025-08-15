import { Request, Response } from 'express';
import { PostViewService } from '../services/post-view.service';
import {  postView, PostViewDTO } from '../dtos/post-view.dto';


const postViewService = new PostViewService();
export const getPostViews = async (req: Request, res: Response) => {
  try {
    const postViews = await postViewService.getAllPostViews();
    res.json(postViews);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getPostViewById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const postViews = await postViewService.getPostViewById(id);
    res.json(postViews);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createPostView = async (  req: Request<{}, {}, PostViewDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const newCategory  = await postViewService.createPostView(req.body);
    res.status(201).json(newCategory);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updatePostView = async (req: Request<{ id: string }, {}, PostViewDTO>, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const postView = await postViewService.updatePostView(id, req.body);
    res.status(200).json(postView);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deletePostView = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const postView = await postViewService.deletePostView(id)
    res.status(201).json(postView);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
