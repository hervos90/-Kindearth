import { Request, Response } from 'express';
import { MessageService } from '../services/message.service';
import {  message, MessageDTO } from '../dtos/message.dto';


const messageService = new MessageService();
export const getMessages = async (req: Request, res: Response) => {
  try {
    const messages = await messageService.getAllMessages();
    res.json(messages);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getMessageById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const messages = await messageService.getMessageById(id);
    res.json(messages);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createMessage = async (  req: Request<{}, {}, MessageDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = message.parse(req.body);
    const newType  = await messageService.createMessage(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateMessage = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = message.parse(req.body);
    const newMessage = await messageService.updateMessage(id, validatedData);
    res.status(200).json(newMessage);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteMessage = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const message = await messageService.deleteMessage(id)
    res.status(201).json(message);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
