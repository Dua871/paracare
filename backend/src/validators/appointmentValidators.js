import { body, param, query } from 'express-validator';

/**
 * Validation pour la création d'un rendez-vous
 */
export const createAppointmentValidation = [
  body('patientId')
    .notEmpty()
    .withMessage('Le patient est requis')
    .isUUID()
    .withMessage('ID patient invalide'),

  body('startAt')
    .notEmpty()
    .withMessage('La date et l\'heure sont requises')
    .isISO8601()
    .withMessage('Format de date invalide')
    .custom((value) => {
      const startDate = new Date(value);
      const now = new Date();
      // Permettre les rendez-vous dans le passé (pour les anciens dossiers)
      // mais alerter si c'est trop ancien
      if (startDate < new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000)) {
        throw new Error('La date ne peut pas être il y a plus d\'un an');
      }
      return true;
    }),

  body('durationMinutes')
    .notEmpty()
    .withMessage('La durée est requise')
    .isInt({ min: 5, max: 480 })
    .withMessage('La durée doit être entre 5 et 480 minutes (8 heures)'),

  body('note')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('La note ne peut pas dépasser 500 caractères'),

  body('status')
    .optional()
    .isIn(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'])
    .withMessage('Statut invalide'),
];

/**
 * Validation pour la mise à jour d'un rendez-vous
 */
export const updateAppointmentValidation = [
  param('id')
    .isUUID()
    .withMessage('ID rendez-vous invalide'),

  body('patientId')
    .optional()
    .isUUID()
    .withMessage('ID patient invalide'),

  body('startAt')
    .optional()
    .isISO8601()
    .withMessage('Format de date invalide'),

  body('durationMinutes')
    .optional()
    .isInt({ min: 5, max: 480 })
    .withMessage('La durée doit être entre 5 et 480 minutes'),

  body('note')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage('La note ne peut pas dépasser 500 caractères'),

  body('status')
    .optional()
    .isIn(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'])
    .withMessage('Statut invalide'),
];

/**
 * Validation pour changer le statut
 */
export const changeStatusValidation = [
  param('id')
    .isUUID()
    .withMessage('ID rendez-vous invalide'),

  body('status')
    .notEmpty()
    .withMessage('Le statut est requis')
    .isIn(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'])
    .withMessage('Statut invalide'),
];

/**
 * Validation pour récupérer/supprimer un rendez-vous par ID
 */
export const appointmentIdValidation = [
  param('id')
    .isUUID()
    .withMessage('ID rendez-vous invalide'),
];

/**
 * Validation pour les filtres de rendez-vous
 */
export const appointmentFiltersValidation = [
  query('patientId')
    .optional()
    .isUUID()
    .withMessage('ID patient invalide'),

  query('status')
    .optional()
    .isIn(['SCHEDULED', 'COMPLETED', 'CANCELLED', 'NO_SHOW'])
    .withMessage('Statut invalide'),

  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('Format de date de début invalide'),

  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('Format de date de fin invalide'),
];
