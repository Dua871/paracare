import express from 'express';
import {
  getPatients,
  getPatientById,
  createPatient,
  updatePatient,
  deletePatient,
  getPatientStats,
} from '../controllers/patientController.js';
import {
  createPatientValidation,
  updatePatientValidation,
  patientIdValidation,
  searchPatientsValidation,
} from '../validators/patientValidators.js';
import { validate } from '../middlewares/validate.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

/**
 * Toutes les routes nécessitent une authentification
 */
router.use(authenticate);

/**
 * Routes pour les patients
 */

// Obtenir les statistiques
router.get('/stats', getPatientStats);

// Lister tous les patients (avec recherche optionnelle)
router.get('/', searchPatientsValidation, validate, getPatients);

// Créer un nouveau patient
router.post('/', createPatientValidation, validate, createPatient);

// Récupérer un patient par ID
router.get('/:id', patientIdValidation, validate, getPatientById);

// Mettre à jour un patient
router.put('/:id', updatePatientValidation, validate, updatePatient);

// Supprimer un patient
router.delete('/:id', patientIdValidation, validate, deletePatient);

export default router;
