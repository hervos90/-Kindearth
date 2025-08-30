import express from 'express';
import passport from '../config/passport';
import { authenticateJWT } from "../middlewares/auth.middleware";
import {login, verify2Factor} from '../controllers/auth.controller';

const router = express.Router();

// router.post('/register', registerUser);
router.post('/login', login);
router.post("/2fa/verify", verify2Factor);

// Route protégée
router.get('/profile', authenticateJWT, (req, res) => {
  res.json({ user: req.user });
});

export default router;

