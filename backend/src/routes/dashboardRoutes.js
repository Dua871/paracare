import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';
import { authenticate } from '../middlewares/auth.js';

const router = express.Router();

// Toutes les routes nécessitent une authentification
router.use(authenticate);

/**
 * GET /api/dashboard/stats
 * Obtenir les statistiques du dashboard
 */
router.get('/stats', getDashboardStats);

export default router;
