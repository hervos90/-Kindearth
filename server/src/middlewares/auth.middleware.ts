import { Request, Response, NextFunction } from "express";
import passport from "passport";
import {  userJWT, UserJWTDTO } from '../dtos/user-jwt-strategy.dto';

export const jwtAuth = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate(
    "jwt",
    { session: false },
    (err: Error | null, user: UserJWTDTO, info: any) => { // 👈 Typage explicite
      if (err) return next(err);
      if (!user) return res.status(401).json({ message: "Token invalide ou expiré" });
      req.user = user;
      next();
    }
  )(req, res, next);
};
 