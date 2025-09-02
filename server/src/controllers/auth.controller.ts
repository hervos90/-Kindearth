import { Request, Response, NextFunction  } from "express";
import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
import * as jwt from "jsonwebtoken"
import { sendOTPEmail} from "../utilitaires/opt";
import { UserService } from '../services/user.service';
import { user, UserDTO } from '../dtos/user.dto';
import { UserLoginDTO } from '../dtos/user-login.dto';
import { userRegister, UserRegisterDTO } from '../dtos/user-register.dto';

import { jwtConfig } from "../config/jwt"
import passport from "passport";

const userService = new UserService();
export const login = async  (req: Request, res: Response, next: NextFunction)=> {
    try {
        passport.authenticate("local", { session: false }, async (err: Error | null, userConnected: UserLoginDTO, info: any) => {
          if (err) return next(err);
          if (!userConnected) return res.status(400).json(info);
          failureRedirect: '/login';

          if (userConnected.is2FAEnabled) {
            const code = Math.floor(100000 + Math.random() * 900000).toString();
            const expires = new Date(Date.now() + 5 * 60 * 1000);

            userConnected.twoFactorCode = code, userConnected.twoFactorExpires=expires;
            const validatedData = user.parse(user);
            await userService.updateUser(userConnected.id, validatedData);

            // if (user.phone) await sendOTPSMS(user.phone, code);
            // else 
              await sendOTPEmail(userConnected.email, code);

            return res.json({ twoFactorRequired: true, userId: userConnected.id });
          }

          // TypeScript sait que token est une string
            const secret = process.env.JWT_SECRET;
            if (!secret) return res.status(500).json({ message: "JWT secret manquant" });

          const token: string = jwt.sign(
              { id: userConnected.id , email: userConnected.email },
              secret,
              { expiresIn: "1h" }
          );

          res.json({ token });
        })(req, res, next);
      } catch (error) {
    return next(error);
  }
};




export const verify2Factor = async (req: Request, res: Response) => {
  const { userId, twoFactorCode } = req.body;
  const userLog = await userService.getUserById(userId);
  if (!userLog || !userLog.twoFactorCode) return res.status(400).json({ error: "OTP non trouvé" });
  if (userLog.twoFactorCode !== twoFactorCode) return res.status(400).json({ error: "Ce code ne correspond pas à celui que vous avez reçu par email" });
  
  if (!userLog.twoFactorExpires)
    return res.status(400).json({ message: "Délais d'expiration du code non valide" });
  if (userLog.twoFactorExpires < new Date()) return res.status(400).json({ error: "Votre Code est expiré" });

  // JWT final
  const jwt = require("jsonwebtoken");
  const token = jwt.sign({ id: userLog.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

  // Nettoyage OTP
  userLog.twoFactorCode = null, userLog.twoFactorExpires = null;
    const validatedData = user.parse(userLog);
  await userService.updateUser(userLog.id, validatedData);
  res.json({ token });
};




export const register = async (req:  Request<{}, {}, UserRegisterDTO>, res: Response, next: NextFunction) => {
  try {
      // console.log(req.body)
      
    const newUser = userRegister.parse(req.body);

    // Vérifier si l'utilisateur existe déjà
      
    const existingUser = await userService.getUserByEmail(newUser.email);

    if (existingUser !== null) {

      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    
    // Hash du mot de passe
    const password = await bcrypt.hash(newUser.password, 10);
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000);
    
    const data = {
      twoFactorExpires : expires,
      twoFactorCode :code,
      email : newUser.email,
      userName : newUser.userName,
      password : password,
      status : false,
      language : "FR",
      country : "Canada",
      registrationDate : new Date(Date.now())
    }
   

    
    // Création de l'utilisateur
    const createdUser =  await userService.createUser(data);
    // await userService.updateUserRegister(createdUser.id, newUser);
    await sendOTPEmail(newUser.email, code);
    return res.status(201).json({ twoFactorRequired: true, userId: createdUser.id });

    // // Sinon, générer JWT
    // const secret = process.env.JWT_SECRET;
    // if (!secret) return res.status(500).json({ message: "JWT secret manquant" });
    // const token: string = jwt.sign(
    //   { id: newUser.id, email: newUser.email },
    //   secret,
    //   { expiresIn: "1h" }
    // );
    // res.status(201).json({ token, user: newUser });


  } catch (error) {
    next(error);
  }
};
