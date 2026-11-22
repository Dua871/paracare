import api from './api';

/**
 * Service pour la gestion des patients
 */
const patientService = {
  /**
   * Récupérer tous les patients
   */
  getAll: async (searchTerm = '') => {
    const params = searchTerm ? { search: searchTerm } : {};
    const response = await api.get('/patients', { params });
    return response.data;
  },

  /**
   * Récupérer un patient par ID
   */
  getById: async (id) => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  /**
   * Créer un nouveau patient
   */
  create: async (patientData) => {
    const response = await api.post('/patients', patientData);
    return response.data;
  },

  /**
   * Mettre à jour un patient
   */
  update: async (id, patientData) => {
    const response = await api.put(`/patients/${id}`, patientData);
    return response.data;
  },

  /**
   * Supprimer un patient
   */
  delete: async (id) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },

  /**
   * Obtenir les statistiques des patients
   */
  getStats: async () => {
    const response = await api.get('/patients/stats');
    return response.data;
  },
};

export default patientService;
