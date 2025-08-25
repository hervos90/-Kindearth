import { Request, Response } from 'express';
import { PostTypeService } from '../services/post-type.service';
import {  postType, PostTypeDTO } from '../dtos/post-type.dto';


const postTypeService = new PostTypeService();
export const getPostTypes = async (req: Request, res: Response) => {
  try {
    const postTypes = await postTypeService.getAllPostTypes();
    res.json(postTypes);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getPostTypeById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const postTypes = await postTypeService.getPostTypeById(id);
    res.json(postTypes);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createPostType = async (  req: Request<{}, {}, PostTypeDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = postType.parse(req.body);
    const newType  = await postTypeService.createPostType(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updatePostType = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const postType = await postTypeService.updatePostType(id, data);
    res.status(200).json(postType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deletePostType = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const postType = await postTypeService.deletePostType(id)
    res.status(201).json(postType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
