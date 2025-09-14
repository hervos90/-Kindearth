import { Request, Response } from 'express';
import { PostService } from '../services/post.service';
import {  post, PostDTO } from '../dtos/post.dto';
import { PostType } from '../generated/prisma';


const postService = new PostService();
export const getPosts = async (req: Request, res: Response) => {
  try {
    console.log("posts");
    const posts = await postService.getAllPosts();
    console.log(posts);
    res.json(posts);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getPostById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const posts = await postService.getPostById(id);
    res.json(posts);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createPost = async (  req: Request<{}, {}, PostDTO>, // Ici on typpe req.body
  res: Response) => {
  try {

    
    const validatedData = { 
        content :req.body.content,
        authorId: 39,
        postType:req.body.postType,
        mode:req.body.mode,
        backgroundColor: req.body.backgroundColor,
        postCategoryId: null
      };




    console.log(validatedData);
    const newType  = await postService.createPost(post.parse(validatedData));
    console.log(newType);
    res.status(201).json(newType);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updatePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const validatedData = post.parse(req.body);
    const newPost = await postService.updatePost(id, validatedData);
    res.status(200).json(newPost);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deletePost = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const post = await postService.deletePost(id)
    res.status(201).json(post);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
