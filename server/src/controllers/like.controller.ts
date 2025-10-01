import { Request, Response } from 'express';
import { LikeService } from '../services/like.service';
import {  like, LikeDTO } from '../dtos/like.dto';


const likeService = new LikeService();
export const getLikes = async (req: Request, res: Response) => {
  try {
    const likes = await likeService.getAllLikes();
    res.json(likes);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const getLikeById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const likes = await likeService.getLikeById(id);
    res.json(likes);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const createLike = async (req: Request, res: Response) => {
  try {
        
       if (!req.body) {
          return res.status(400).json({ error: "req.body is undefined" });
        }

          // Récupère les infos du post
          const { postId, commentId, isLike, isPost, isComment } = req.body;
          
         
    console.log(req.body);
    // const validatedData = like.parse(req.body);

    //si c'est un like de post
    if(isPost)
    {
        const likeData = {
            commentId:null,
            postId,
            userId: 39, // à adapter selon l'utilisateur connecté
            isLike:true,
        };

        const existData = await likeService.getLikeByPostIdAndUserId(postId, 39);
        if(existData)
        {
            const newType  = await likeService.deleteLikeByPostIdAndUserId(postId, 39);
            res.status(201).json(newType);
        }
        else
        {
            const newType  = await likeService.createLike(likeData);
            res.status(201).json(newType);
        }
    }
    //si c'est un like de commmentaire
    if(isComment)
    {
        const likeData = {
            commentId,
            postId:null,
            userId: 39, // à adapter selon l'utilisateur connecté
            isLike:true,
        };
        const existData = await likeService.getLikeByCommentIdAndUserId(commentId, 39);

        
        if(existData)
        {        console.log('suppression  ');
            const newType  = await likeService.deleteLikeByCommentIdAndUserId(commentId, 39);
            res.status(201).json(newType);
        }
        else
        {
          console.log("ceci prouve que ça marche");
            const newType  = await likeService.createLike(likeData);
            res.status(201).json(newType);
        }
    }

  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const updateLike = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const data = req.body;
    const validatedData = like.parse(req.body);
    const newLike = await likeService.updateLike(id, validatedData);
    res.status(200).json(newLike);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}


export const deleteLike = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const like = await likeService.deleteLike(id)
    res.status(201).json(like);
  } catch (error: any) {
    if (error.statusCode === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  } 
}
