import { verifyToken } from '../config/jwt.js';
import prisma from '../config/database.js';
import { AppError } from './errorHandler.js';

/**
 * Middleware pour vérifier l'authentification JWT
 */
export const authenticate = async (req, res, next) => {
  try {
    // Récupérer le token du header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Token d\'authentification manquant', 401, 'UNAUTHORIZED');
    }

    const token = authHeader.substring(7); // Enlever "Bearer "

    // Vérifier et décoder le token
    const decoded = verifyToken(token);

    // Récupérer l'utilisateur depuis la base de données
    const user = await prisma.professional.findUnique({
      where: { id: decoded.userId },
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

    if (!user) {
      throw new AppError('Utilisateur non trouvé', 401, 'USER_NOT_FOUND');
    }

    // Attacher l'utilisateur à la requête
    req.user = user;

    next();
  } catch (error) {
    if (error.message === 'Token invalide ou expiré') {
      return next(new AppError('Session expirée, veuillez vous reconnecter', 401, 'TOKEN_EXPIRED'));
    }
    next(error);
  }
};

/**
 * Middleware optionnel pour récupérer l'utilisateur si le token est présent
 * (ne bloque pas si le token est absent)
 */
export const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const decoded = verifyToken(token);

      const user = await prisma.professional.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
          specialty: true,
          timezone: true,
        },
      });

      if (user) {
        req.user = user;
      }
    }
  } catch (error) {
    // Ignorer les erreurs pour l'authentification optionnelle
  }

  next();
};
