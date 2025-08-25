import { Request, Response } from 'express';
import { FriendService } from '../services/friend.service';
import {  friend, FriendDTO } from '../dtos/friend.dto';


const friendService = new FriendService();
export const getFriends = async (req: Request, res: Response) => {
  try {
    const friends = await friendService.getAllFriends();
    res.json(friends);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getFriendById = async (req: Request, res: Response) => {
  try 
  {
    const id = Number(req.params.id);
    const friends = await friendService.getFriendById(id);
    res.json(friends);
  } 
  catch (error: any) 
  {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createFriend = async (  req: Request<{}, {}, FriendDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = friend.parse(req.body);
    const newType  = await friendService.createFriend(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateFriend = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = friend.parse(req.body);
    const newFriend = await friendService.updateFriend(id, validatedData);
    res.status(200).json(newFriend);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteFriend = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const friend = await friendService.deleteFriend(id)
    res.status(201).json(friend);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
