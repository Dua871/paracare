import { useState, useEffect, useCallback } from 'react';
import appointmentService from '../services/appointmentService';

const EMPTY_FILTERS = {};

/**
 * Hook personnalisé pour gérer les rendez-vous
 */
export const useAppointments = (autoFetch = true, filters = EMPTY_FILTERS) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Récupérer tous les rendez-vous
  const fetchAppointments = useCallback(async (customFilters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await appointmentService.getAll({ ...filters, ...customFilters });
      setAppointments(response.data.appointments);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des rendez-vous');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Créer un rendez-vous
  const createAppointment = useCallback(async (appointmentData) => {
    try {
      const response = await appointmentService.create(appointmentData);
      await fetchAppointments(); // Recharger la liste
      return { success: true, data: response.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors de la création',
        errors: err.response?.data?.errors,
      };
    }
  }, [fetchAppointments]);

  // Mettre à jour un rendez-vous
  const updateAppointment = useCallback(async (id, appointmentData) => {
    try {
      const response = await appointmentService.update(id, appointmentData);
      await fetchAppointments(); // Recharger la liste
      return { success: true, data: response.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors de la mise à jour',
      };
    }
  }, [fetchAppointments]);

  // Changer le statut
  const changeStatus = useCallback(async (id, status) => {
    try {
      await appointmentService.changeStatus(id, status);
      await fetchAppointments(); // Recharger la liste
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors du changement de statut',
      };
    }
  }, [fetchAppointments]);

  // Supprimer un rendez-vous
  const deleteAppointment = useCallback(async (id) => {
    try {
      await appointmentService.delete(id);
      await fetchAppointments(); // Recharger la liste
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors de la suppression',
      };
    }
  }, [fetchAppointments]);

  // Charger les rendez-vous au montage si autoFetch est activé
  useEffect(() => {
    if (autoFetch) {
      fetchAppointments();
    }
  }, [autoFetch, fetchAppointments]);

  return {
    appointments,
    loading,
    error,
    fetchAppointments,
    createAppointment,
    updateAppointment,
    changeStatus,
    deleteAppointment,
  };
};
