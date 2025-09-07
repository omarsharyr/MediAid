import { Router } from 'express';
import { register, login, refreshToken, logout, sendOTP, verifyOTP } from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validation';
import { registerSchema, loginSchema, otpSchema, verifyOTPSchema } from '../schemas/auth.schemas';

const router = Router();

// Public routes
router.post('/register', validateRequest(registerSchema), register);
router.post('/login', validateRequest(loginSchema), login);
router.post('/refresh-token', refreshToken);
router.post('/logout', logout);

// OTP routes
router.post('/send-otp', validateRequest(otpSchema), sendOTP);
router.post('/verify-otp', validateRequest(verifyOTPSchema), verifyOTP);

export default router;
