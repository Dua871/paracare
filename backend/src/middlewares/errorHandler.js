/**
 * Middleware de gestion des erreurs centralisé
 */
export const errorHandler = (err, req, res, next) => {
  if (process.env.NODE_ENV === 'production') {
    console.error('API error:', {
      name: err.name,
      code: err.code,
      statusCode: err.statusCode,
    });
  } else {
    console.error('❌ Error:', err);
  }

  // Erreur de validation Prisma
  if (err.code === 'P2002') {
    return res.status(409).json({
      success: false,
      message: 'Cette ressource existe déjà',
      error: 'DUPLICATE_RESOURCE'
    });
  }

  // Erreur de relation Prisma (ressource non trouvée)
  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      message: 'Ressource non trouvée',
      error: 'NOT_FOUND'
    });
  }

  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Token invalide',
      error: 'INVALID_TOKEN'
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Session expirée',
      error: 'TOKEN_EXPIRED'
    });
  }

  // Erreur personnalisée avec status
  const statusCode = err.statusCode || 500;
  const message = statusCode >= 500 && !err.isOperational
    ? 'Une erreur interne est survenue'
    : err.message || 'Une erreur interne est survenue';

  res.status(statusCode).json({
    success: false,
    message,
    error: err.code || 'INTERNAL_ERROR',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

/**
 * Classe pour créer des erreurs personnalisées
 */
export class AppError extends Error {
  constructor(message, statusCode = 500, code = 'ERROR') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}
