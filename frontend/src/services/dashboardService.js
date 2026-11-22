import api from './api';

/**
 * Service pour le dashboard
 */
const dashboardService = {
  /**
   * Récupérer les statistiques du dashboard
   */
  getStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },
};

export default dashboardService;
