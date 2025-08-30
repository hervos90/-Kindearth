import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { sendOTPEmail} from "../utilitaires/opt";

const prisma = new PrismaClient();

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ error: "Utilisateur introuvable" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ error: "Mot de passe incorrect" });

  if (user.is2FAEnabled) {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000);

    await prisma.user.update({
      where: { id: user.id },
      data: { twoFactorCode: code, twoFactorExpires: expires },
    });

    // if (user.phone) await sendOTPSMS(user.phone, code);
    // else 
        await sendOTPEmail(user.email, code);

    return res.json({ twoFactorRequired: true, userId: user.id });
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: "1h" });
  res.json({ token });
};


export const verify2Factor = async (req: Request, res: Response) => {
  const { userId, code } = req.body;
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user || !user.twoFactorCode) return res.status(400).json({ error: "OTP non trouvé" });
  if (user.twoFactorCode !== code) return res.status(400).json({ error: "Code invalide" });
  if (user.twoFactorExpires < new Date()) return res.status(400).json({ error: "Code expiré" });

  // JWT final
  const jwt = require("jsonwebtoken");
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

  // Nettoyage OTP
  await prisma.user.update({
    where: { id: user.id },
    data: { twoFactorCode: null, twoFactorExpires: null }
  });

  res.json({ token });
};
