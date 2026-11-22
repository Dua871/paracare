import { body, param, query } from 'express-validator';

/**
 * Validation pour la création d'un patient
 */
export const createPatientValidation = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('Le prénom est requis')
    .isLength({ min: 2, max: 50 })
    .withMessage('Le prénom doit contenir entre 2 et 50 caractères'),

  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Le nom est requis')
    .isLength({ min: 2, max: 50 })
    .withMessage('Le nom doit contenir entre 2 et 50 caractères'),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Le numéro de téléphone est requis')
    .matches(/^[0-9+\s()-]+$/)
    .withMessage('Le numéro de téléphone doit être valide'),

  body('email')
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage('L\'email doit être valide')
    .normalizeEmail(),

  body('birthDate')
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage('La date de naissance doit être valide')
    .custom((value) => {
      const birthDate = new Date(value);
      const today = new Date();
      if (birthDate > today) {
        throw new Error('La date de naissance ne peut pas être dans le futur');
      }
      return true;
    }),
];

/**
 * Validation pour la mise à jour d'un patient
 */
export const updatePatientValidation = [
  param('id')
    .isUUID()
    .withMessage('ID patient invalide'),

  body('firstName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Le prénom doit contenir entre 2 et 50 caractères'),

  body('lastName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Le nom doit contenir entre 2 et 50 caractères'),

  body('phone')
    .optional()
    .trim()
    .matches(/^[0-9+\s()-]+$/)
    .withMessage('Le numéro de téléphone doit être valide'),

  body('email')
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage('L\'email doit être valide')
    .normalizeEmail(),

  body('birthDate')
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage('La date de naissance doit être valide')
    .custom((value) => {
      if (!value) return true;
      const birthDate = new Date(value);
      const today = new Date();
      if (birthDate > today) {
        throw new Error('La date de naissance ne peut pas être dans le futur');
      }
      return true;
    }),
];

/**
 * Validation pour récupérer/supprimer un patient par ID
 */
export const patientIdValidation = [
  param('id')
    .isUUID()
    .withMessage('ID patient invalide'),
];

/**
 * Validation pour la recherche de patients
 */
export const searchPatientsValidation = [
  query('search')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Le terme de recherche doit contenir entre 1 et 100 caractères'),
];
