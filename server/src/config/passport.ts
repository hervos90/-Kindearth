import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { Strategy as GoogleStrategy, VerifyCallback } from "passport-google-oauth20";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import {UserService} from "../services/user.service"
import dotenv from "dotenv";
dotenv.config();
const userService  = new UserService();
passport.use(
  new LocalStrategy(
    { usernameField: "email" },
    async (email: string, password: string, done) => {
      try {
        const user = await userService.getUserByEmail(email);
        if (!user) return done(null, false, { message: "Utilisateur introuvable" });
        if(!user.password)
          return ("erreur de mot de passe")
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return done(null, false, { message: "Mot de passe incorrect" });

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);


const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET!,
};

passport.use(
  new JwtStrategy(opts, async (jwt_payload, done) => {
    try {
      const user = await userService.getUserById(jwt_payload.id);
      if (user) return done(null, user);
      return done(null, false);
    } catch (err) {
      return done(err, false);
    }
  })
);


// const GoogleStrategy = require("passport-google-oauth20").Strategy;

// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID as string,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
//       callbackURL: "/auth/google/callback"
//     },
//     async ( accessToken: string,
//       refreshToken: string,
//       profile: any, // profile a déjà des types mais `any` est souvent plus simple ici
//       done: VerifyCallback) => {
//       try {
//         let user = await userService.getUserById({ where: { googleId: profile.id } });
//         if (!user) {
//           user = await prisma.user.create({
//             data: {
//               email: profile.emails[0].value,
//               googleId: profile.id
//             }
//           });
//         }
//         return done(null, user);
//       } catch (err) {
//         return done(err, false);
//       }
//     }
//   )
// );



export default passport;