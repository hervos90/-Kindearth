import { Request, Response, NextFunction  } from "express";
import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
import * as jwt from "jsonwebtoken"
import { sendOTPEmail} from "../utilitaires/opt";
import { UserService } from '../services/user.service';
import { user, UserDTO } from '../dtos/user.dto';
import { UserLoginDTO } from '../dtos/user-login.dto';
import { userRegister, UserRegisterDTO } from '../dtos/user-register.dto';
import { userOtp, UserOtpDTO } from '../dtos/user-otp.dto';


import { jwtConfig } from "../config/jwt"
import passport from "passport";
import is from "zod/v4/locales/is.cjs";
import { Console } from "console";

const userService = new UserService();
//définition des variables globales
const code = Math.floor(1000 + Math.random() * 9000).toString();
const expires = new Date(Date.now() + 5 * 60 * 1000);

export const login = async  (req: Request, res: Response, next: NextFunction)=> {
    try {

        passport.authenticate("local", { session: false }, async (err: Error | null, userConnected: UserLoginDTO, info: any) => {
          if (err) return next(err);
          if (!userConnected) return res.status(400).json(info);
          failureRedirect: '/login';

          if (userConnected.is2FAEnabled) {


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
            if (!secret) return res.status(500).json({ error: "JWT secret manquant" });

            const token = MakeToken(userConnected.id, userConnected.email , process.env.JWT_SECRET as string)
          res.json({ token });
        })(req, res, next);
      } catch (error) {
    return next(error);
  }
};




export const register = async (req:  Request<{}, {}, UserRegisterDTO>, res: Response, next: NextFunction) => {
  try 
  {
    const newUser = userRegister.parse(req.body);
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await userService.getUserByEmail(newUser.email);
    if (existingUser !== null) {
      return res.status(400).json({ error: "Cette adresse est déjà utilisée par un autre utilisateur" });
    }

    const data = {
      twoFactorExpires : expires,
      twoFactorCode :code,
      email : newUser.email,
      userName : newUser.userName,
      password : await BycrypPassword(newUser.password),
      isEnable : false,
      isEmailVerified : false,
      language : "FR",
      country : "Canada",
      registrationDate : new Date(Date.now())
    }

    // Création de l'utilisateur
    const createdUser =  await userService.createUser(data);
    // await userService.updateUserRegister(createdUser.id, newUser);
    await sendOTPEmail(newUser.email, code);
    console.log(createdUser.id);
    return res.status(201).json({ otpRequired: true, userId: createdUser.id });

  } catch (error) {
    next(error);
  }
};




export const otpRequired = async (req: Request, res: Response) => {
  const { userId, twoFactorCode } = req.body;
  console.log('hervos');
  const userLog = await userService.getUserById(userId);
  if (!userLog || !userLog.twoFactorCode) return res.status(400).json({ error: "OTP non trouvé" });
  if (userLog.twoFactorCode !== twoFactorCode) return res.status(400).json({ error: "Ce code ne correspond pas à celui que vous avez reçu par email" });
  
  if (!userLog.twoFactorExpires)
    return res.status(400).json({ error: "Délais d'expiration du code non valide" });
  if (userLog.twoFactorExpires < new Date()) return res.status(400).json({ error: "Votre Code est expiré" });

  // JWT final
  const jwt = require("jsonwebtoken");
  const token = MakeToken(userLog.id, userLog.email , process.env.JWT_SECRET as string)

  const data = {
      twoFactorExpires : null,
      twoFactorCode :null,
      isEnable : false,
      isEmailVerified : true
    }

  // Nettoyage OTP
  await userService.updateUserOtp(userLog.id, data);
  res.json({ token : token, userId : userLog.id });
};



//cryptage du mot de passe
const BycrypPassword = ( password:string) =>
{
   return bcrypt.hash(password, 10)
}

const MakeToken = (id: number, email : string, secret : string) =>
{
   return  jwt.sign(
              { id: id , email: email },
              secret,
              { expiresIn: "1h" }
          );
}  
