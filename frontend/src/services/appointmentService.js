import api from './api';

/**
 * Service pour la gestion des rendez-vous
 */
const appointmentService = {
  /**
   * Récupérer tous les rendez-vous
   */
  getAll: async (filters = {}) => {
    const response = await api.get('/appointments', { params: filters });
    return response.data;
  },

  /**
   * Récupérer un rendez-vous par ID
   */
  getById: async (id) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  /**
   * Créer un nouveau rendez-vous
   */
  create: async (appointmentData) => {
    const response = await api.post('/appointments', appointmentData);
    return response.data;
  },

  /**
   * Mettre à jour un rendez-vous
   */
  update: async (id, appointmentData) => {
    const response = await api.put(`/appointments/${id}`, appointmentData);
    return response.data;
  },

  /**
   * Changer le statut d'un rendez-vous
   */
  changeStatus: async (id, status) => {
    const response = await api.patch(`/appointments/${id}/status`, { status });
    return response.data;
  },

  /**
   * Supprimer un rendez-vous
   */
  delete: async (id) => {
    const response = await api.delete(`/appointments/${id}`);
    return response.data;
  },

  /**
   * Obtenir les statistiques des rendez-vous
   */
  getStats: async () => {
    const response = await api.get('/appointments/stats');
    return response.data;
  },
};

export default appointmentService;
