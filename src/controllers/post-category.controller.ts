import { Request, Response } from 'express';
import { PostCategoryService } from '../services/post-category.service';
import {  postCategory, PostCategoryDTO } from '../dtos/post-category.dto';


const postCategoryService = new PostCategoryService();

export const getPostCategories = async (req: Request, res: Response) => {
  try {
    const postCategories = await postCategoryService.getAllPostCategories();
    res.json(postCategories);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
};


export const getPostCategoryById = async (req: Request, res: Response) => {
  try {

    const id = Number(req.params.id);
    const postCategories = await postCategoryService.getPostCategoryById(id);
    res.json(postCategories);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
};

export const createPostCategory = async (  req: Request<{}, {}, PostCategoryDTO>, // Ici on typpe req.body
  res: Response) => {
  try {

       // Validation et nettoyage
    const validatedData = postCategory.parse(req.body);
    const newCategory  = await postCategoryService.createPostCategory(validatedData);

    res.status(201).json(newCategory);
   } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
};

export const updatePostCategory = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const data = req.body;

  // if (isNaN(id)) {
  //   return res.status(400).json({ error: 'ID invalide' });
  // }

  try {
    const postCategory = await postCategoryService.updatePostCategory(id, data);
    res.status(200).json(postCategory);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
};

export const deletePostCategory = async (req: Request, res: Response) => {
   try {
     const id = Number(req.params.id);
    const postCategory = await postCategoryService.deletePostCategory(id)
    res.status(201).json(postCategory);
   } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
};
