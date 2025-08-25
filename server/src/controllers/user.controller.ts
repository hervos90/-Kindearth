import { Request, Response } from 'express';
import { UserService } from '../services/user.service';
import {  user, UserDTO } from '../dtos/user.dto';


const userService = new UserService();
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getUserById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const users = await userService.getUserById(id);
    res.json(users);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createUser = async (  req: Request<{}, {}, UserDTO>, // Ici on typpe req.body
  res: Response) => {
  try {
    const validatedData = user.parse(req.body);
    const newType  = await userService.createUser(validatedData);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = user.parse(req.body);
    const newUser = await userService.updateUser(id, validatedData);
    res.status(200).json(newUser);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const user = await userService.deleteUser(id)
    res.status(201).json(user);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
