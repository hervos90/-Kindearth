import { Request, Response } from 'express';
import { ShareService } from '../services/share.service';
import {  share, ShareDTO } from '../dtos/share.dto';


const shareService = new ShareService();
export const getShares = async (req: Request, res: Response) => {
  try {
    const shares = await shareService.getAllShares();
    res.json(shares);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getShareById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const shares = await shareService.getShareById(id);
    res.json(shares);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createShare = async (  req: Request<{}, {}, ShareDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = share.parse(req.body);
    const newType  = await shareService.createShare(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateShare = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = share.parse(req.body);
    const newShare = await shareService.updateShare(id, validatedData);
    res.status(200).json(newShare);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteShare = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const share = await shareService.deleteShare(id)
    res.status(201).json(share);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
