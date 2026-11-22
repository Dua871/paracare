import { useState } from 'react';
import dashboardService from '../services/dashboardService';

/**
 * Hook personnalisé pour gérer le dashboard
 */
export const useDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Récupérer les statistiques
   */
  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await dashboardService.getStats();
      setStats(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des statistiques');
      console.error('Erreur fetchStats:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    stats,
    loading,
    error,
    fetchStats,
  };
};
