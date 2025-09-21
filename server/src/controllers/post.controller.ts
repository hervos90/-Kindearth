import { Request, Response } from 'express';
  import { MediaType} from '../generated/prisma';
import { PostService } from '../services/post.service';
import {  post, PostDTO } from '../dtos/post.dto';
import { PostType } from '../generated/prisma';


const postService = new PostService();
export const getPosts = async (req: Request, res: Response) => {
  try {
    // console.log("posts");
    const posts = await postService.getAllPosts();
    // console.log(posts);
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


export const createPost = async (req: Request, res: Response)=> { // multipart/form-data
  try {
    console.log('ehrefos');
    console.log('Headers:', req.headers);
    console.log('Files array:', (req as any).files);
    console.log('Raw body:', req.body);
    
    if (!req.body) {
      return res.status(400).json({ error: "req.body is undefined" });
    }

    // Récupère les infos du post
    const { caption, content, postType, mode, backgroundColor } = req.body;
    // Récupère les fichiers uploadés (via multer)
  const files = (req as any).files;

    // 1. Crée le post
    const postData = {
      caption,
      content,
      authorId: 39, // à adapter selon l'utilisateur connecté
      postType,
      mode,
      backgroundColor,
      postCategoryId: null
    };
    const newPost = await postService.createPost(post.parse(postData));

    // 2. Enregistre chaque fichier dans Media et lie au post
    const mediaService = new (require('../services/media.service').MediaService)();
    if (files && files.length) {
      for (const file of files) {
        // Enregistre seulement le nom du fichier
        await mediaService.createMedia({
          url: file.filename, // nom du fichier uniquement
          type: MediaType.IMAGE,
          userId: newPost.authorId,
          postId: newPost.id,
          messageId: null
        });
      }
    }

    res.status(201).json(newPost);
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
