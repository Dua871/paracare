import prisma from '../config/database.js';
import { hashPassword, comparePassword } from '../utils/password.js';
import { generateToken } from '../config/jwt.js';
import { AppError } from '../middlewares/errorHandler.js';

/**
 * Inscription d'un nouveau professionnel
 * POST /api/auth/register
 */
export const register = async (req, res, next) => {
  try {
    const { fullName, email, password, phone, specialty, timezone } = req.body;

    // Vérifier si l'email existe déjà
    const existingUser = await prisma.professional.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      throw new AppError('Cet email est déjà utilisé', 409, 'EMAIL_EXISTS');
    }

    // Hasher le mot de passe
    const passwordHash = await hashPassword(password);

    // Créer le professionnel
    const professional = await prisma.professional.create({
      data: {
        fullName,
        email: email.toLowerCase(),
        passwordHash,
        phone,
        specialty,
        timezone: timezone || 'Europe/Paris',
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        specialty: true,
        timezone: true,
        createdAt: true,
      },
    });

    // Générer le token JWT
    const token = generateToken(professional);

    res.status(201).json({
      success: true,
      message: 'Inscription réussie',
      data: {
        user: professional,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Connexion d'un professionnel
 * POST /api/auth/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Rechercher le professionnel
    const professional = await prisma.professional.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!professional) {
      throw new AppError('Email ou mot de passe incorrect', 401, 'INVALID_CREDENTIALS');
    }

    // Vérifier le mot de passe
    const isPasswordValid = await comparePassword(password, professional.passwordHash);

    if (!isPasswordValid) {
      throw new AppError('Email ou mot de passe incorrect', 401, 'INVALID_CREDENTIALS');
    }

    // Générer le token JWT
    const token = generateToken(professional);

    // Retourner les données sans le mot de passe
    const { passwordHash, ...userWithoutPassword } = professional;

    res.json({
      success: true,
      message: 'Connexion réussie',
      data: {
        user: userWithoutPassword,
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Récupérer le profil de l'utilisateur connecté
 * GET /api/auth/me
 */
export const getProfile = async (req, res, next) => {
  try {
    // L'utilisateur est déjà attaché par le middleware authenticate
    res.json({
      success: true,
      data: {
        user: req.user,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Mettre à jour le profil
 * PUT /api/auth/profile
 */
export const updateProfile = async (req, res, next) => {
  try {
    const { fullName, phone, specialty, timezone } = req.body;
    const userId = req.user.id;

    // Préparer les données à mettre à jour
    const updateData = {};
    if (fullName) updateData.fullName = fullName;
    if (phone) updateData.phone = phone;
    if (specialty) updateData.specialty = specialty;
    if (timezone) updateData.timezone = timezone;

    // Mettre à jour le profil
    const updatedUser = await prisma.professional.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        specialty: true,
        timezone: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.json({
      success: true,
      message: 'Profil mis à jour avec succès',
      data: {
        user: updatedUser,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Changer le mot de passe
 * PUT /api/auth/password
 */
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    // Récupérer l'utilisateur avec le mot de passe
    const user = await prisma.professional.findUnique({
      where: { id: userId },
    });

    // Vérifier le mot de passe actuel
    const isPasswordValid = await comparePassword(currentPassword, user.passwordHash);

    if (!isPasswordValid) {
      throw new AppError('Mot de passe actuel incorrect', 401, 'INVALID_PASSWORD');
    }

    // Hasher le nouveau mot de passe
    const newPasswordHash = await hashPassword(newPassword);

    // Mettre à jour le mot de passe
    await prisma.professional.update({
      where: { id: userId },
      data: { passwordHash: newPasswordHash },
    });

    res.json({
      success: true,
      message: 'Mot de passe modifié avec succès',
    });
  } catch (error) {
    next(error);
  }
};
