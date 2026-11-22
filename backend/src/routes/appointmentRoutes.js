import express from 'express';
import {
  getAppointments,
  getAppointmentById,
  createAppointment,
  updateAppointment,
  changeAppointmentStatus,
  deleteAppointment,
  getAppointmentStats,
} from '../controllers/appointmentController.js';
import {
  createAppointmentValidation,
  updateAppointmentValidation,
  changeStatusValidation,
  appointmentIdValidation,
  appointmentFiltersValidation,
} from '../validators/appointmentValidators.js';
import { validate } from '../middlewares/validate.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

/**
 * Toutes les routes nécessitent une authentification
 */
router.use(authenticate);

/**
 * Routes pour les rendez-vous
 */

// Obtenir les statistiques
router.get('/stats', getAppointmentStats);

// Lister tous les rendez-vous (avec filtres optionnels)
router.get('/', appointmentFiltersValidation, validate, getAppointments);

// Créer un nouveau rendez-vous
router.post('/', createAppointmentValidation, validate, createAppointment);

// Récupérer un rendez-vous par ID
router.get('/:id', appointmentIdValidation, validate, getAppointmentById);

// Mettre à jour un rendez-vous
router.put('/:id', updateAppointmentValidation, validate, updateAppointment);

// Changer le statut d'un rendez-vous
router.patch('/:id/status', changeStatusValidation, validate, changeAppointmentStatus);

// Supprimer un rendez-vous
router.delete('/:id', appointmentIdValidation, validate, deleteAppointment);

export default router;
