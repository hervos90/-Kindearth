import express from 'express';
import passport from '../config/passport';
import { jwtAuth } from "../middlewares/auth.middleware";
import {login, register, otpRequired} from '../controllers/auth.controller';

const router = express.Router();

// router.post('/register', registerUser);
router.post('/login', login);
router.post('/register', register);
// router.post("/2fa/verify", verify2Factor);
router.post("/otp-required", otpRequired);


// Route protégée
router.get('/profile', jwtAuth, (req, res) => {
  res.json({ user: req.user });
});

export default router;

