import { Request, Response } from 'express';
import { LikeService } from '../services/like.service';
import {  like, LikeDTO } from '../dtos/like.dto';


const likeService = new LikeService();
export const getLikes = async (req: Request, res: Response) => {
  try {
    const likes = await likeService.getAllLikes();
    res.json(likes);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getLikeById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const likes = await likeService.getLikeById(id);
    res.json(likes);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createLike = async (  req: Request<{}, {}, LikeDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = like.parse(req.body);
    const newType  = await likeService.createLike(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateLike = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = like.parse(req.body);
    const newLike = await likeService.updateLike(id, validatedData);
    res.status(200).json(newLike);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteLike = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const like = await likeService.deleteLike(id)
    res.status(201).json(like);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
