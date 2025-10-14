import { Request, Response } from 'express';
import { DailyMessageService } from '../services/daily-message.service';
import { message, DailyMessageDTO } from '../dtos/daily-message.dto';


const dailyMessageService = new DailyMessageService();
export const getDailyMessages = async (req: Request, res: Response) => {
  try {
    const dailyMessages = await dailyMessageService.getAllDailyMessages();
    res.json(dailyMessages);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.dailyMessage });
    } else {
      res.status(500).json({ error: error.dailyMessage });
    }
  } 
}


export const getDailyMessageById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const dailyMessages = await dailyMessageService.getDailyMessageById(id);
    res.json(dailyMessages);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.dailyMessage });
    } else {
      res.status(500).json({ error: error.dailyMessage });
    }
  } 
}


export const createDailyMessage = async (  req: Request<{}, {}, DailyMessageDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    // console.log(req.body);
    const validatedData = {content:req.body.content, dateSend:req.body.dateSend, userId: 39}; // Valide et parse les données


    console.log(validatedData);
    const newType  = await dailyMessageService.createDailyMessage(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateDailyMessage = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = message.parse(req.body);
    const newMessage = await dailyMessageService.updateDailyMessage(id, validatedData);
    res.status(200).json(newMessage);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.dailyMessage });
    } else {
      res.status(500).json({ error: error.dailyMessage });
    }
  } 
}


export const deleteDailyMessage = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const dailyMessage = await dailyMessageService.deleteDailyMessage(id)
    res.status(201).json(dailyMessage);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.dailyMessage });
    } else {
      res.status(500).json({ error: error.dailyMessage });
    }
  } 
}
