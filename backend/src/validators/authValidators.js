import { body } from 'express-validator';

/**
 * Validation pour l'inscription
 */
export const registerValidation = [
  body('fullName')
    .trim()
    .notEmpty()
    .withMessage('Le nom complet est requis')
    .isLength({ min: 2, max: 100 })
    .withMessage('Le nom doit contenir entre 2 et 100 caractères'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('L\'email est requis')
    .isEmail()
    .withMessage('L\'email doit être valide')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis')
    .isLength({ min: 8 })
    .withMessage('Le mot de passe doit contenir au moins 8 caractères')
    .matches(/[a-zA-Z]/)
    .withMessage('Le mot de passe doit contenir au moins une lettre')
    .matches(/[0-9]/)
    .withMessage('Le mot de passe doit contenir au moins un chiffre'),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Le numéro de téléphone est requis')
    .matches(/^[0-9+\s()-]+$/)
    .withMessage('Le numéro de téléphone doit être valide'),

  body('specialty')
    .trim()
    .notEmpty()
    .withMessage('La spécialité est requise')
    .isIn([
      'Kinésithérapeute',
      'Orthophoniste',
      'Psychologue',
      'Diététicien',
      'Ergothérapeute',
      'Ostéopathe',
      'Infirmier',
      'Autre',
    ])
    .withMessage('Spécialité non valide'),
];

/**
 * Validation pour la connexion
 */
export const loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('L\'email est requis')
    .isEmail()
    .withMessage('L\'email doit être valide')
    .normalizeEmail(),

  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis'),
];

/**
 * Validation pour la mise à jour du profil
 */
export const updateProfileValidation = [
  body('fullName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Le nom doit contenir entre 2 et 100 caractères'),

  body('phone')
    .optional()
    .trim()
    .matches(/^[0-9+\s()-]+$/)
    .withMessage('Le numéro de téléphone doit être valide'),

  body('specialty')
    .optional()
    .trim()
    .isIn([
      'Kinésithérapeute',
      'Orthophoniste',
      'Psychologue',
      'Diététicien',
      'Ergothérapeute',
      'Ostéopathe',
      'Infirmier',
      'Autre',
    ])
    .withMessage('Spécialité non valide'),
];

/**
 * Validation pour le changement de mot de passe
 */
export const changePasswordValidation = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Le mot de passe actuel est requis'),

  body('newPassword')
    .notEmpty()
    .withMessage('Le nouveau mot de passe est requis')
    .isLength({ min: 8 })
    .withMessage('Le mot de passe doit contenir au moins 8 caractères')
    .matches(/[a-zA-Z]/)
    .withMessage('Le mot de passe doit contenir au moins une lettre')
    .matches(/[0-9]/)
    .withMessage('Le mot de passe doit contenir au moins un chiffre'),
];
