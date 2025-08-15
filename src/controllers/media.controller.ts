import { Request, Response } from 'express';
import { MediaService } from '../services/media.service';
import {  media, MediaDTO } from '../dtos/media.dto';


const mediaService = new MediaService();
export const getMedias = async (req: Request, res: Response) => {
  try {
    const medias = await mediaService.getAllMedias();
    res.json(medias);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getMediaById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const medias = await mediaService.getMediaById(id);
    res.json(medias);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createMedia = async (  req: Request<{}, {}, MediaDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = media.parse(req.body);
    const newType  = await mediaService.createMedia(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateMedia = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = media.parse(req.body);
    const newMedia = await mediaService.updateMedia(id, validatedData);
    res.status(200).json(newMedia);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteMedia = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const media = await mediaService.deleteMedia(id)
    res.status(201).json(media);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
