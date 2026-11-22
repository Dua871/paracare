import express from 'express';
import rateLimit from 'express-rate-limit';
import {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
} from '../controllers/authController.js';
import {
  registerValidation,
  loginValidation,
  updateProfileValidation,
  changePasswordValidation,
} from '../validators/authValidators.js';
import { validate } from '../middlewares/validate.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Trop de tentatives de connexion. Réessayez dans 15 minutes.',
    error: 'TOO_MANY_REQUESTS',
  },
});
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Trop de créations de compte. Réessayez dans une heure.',
    error: 'TOO_MANY_REQUESTS',
  },
});

/**
 * Routes publiques (sans authentification)
 */

// Inscription
router.post('/register', registerLimiter, registerValidation, validate, register);

// Connexion
router.post('/login', loginLimiter, loginValidation, validate, login);

/**
 * Routes protégées (avec authentification)
 */

// Récupérer le profil
router.get('/me', authenticate, getProfile);

// Mettre à jour le profil
router.put('/profile', authenticate, updateProfileValidation, validate, updateProfile);

// Changer le mot de passe
router.put('/password', authenticate, changePasswordValidation, validate, changePassword);

export default router;
