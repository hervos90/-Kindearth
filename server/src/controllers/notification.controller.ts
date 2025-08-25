import { Request, Response } from 'express';
import { NotificationService } from '../services/notification.service';
import {  notification, NotificationDTO } from '../dtos/notification.dto';


const notificationService = new NotificationService();
export const getNotifications = async (req: Request, res: Response) => {
  try {
    const notifications = await notificationService.getAllNotifications();
    res.json(notifications);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getNotificationById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const notifications = await notificationService.getNotificationById(id);
    res.json(notifications);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createNotification = async (  req: Request<{}, {}, NotificationDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = notification.parse(req.body);
    const newType  = await notificationService.createNotification(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateNotification = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = notification.parse(req.body);
    const newNotification = await notificationService.updateNotification(id, validatedData);
    res.status(200).json(newNotification);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteNotification = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const notification = await notificationService.deleteNotification(id)
    res.status(201).json(notification);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
