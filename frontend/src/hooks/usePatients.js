import { useState, useEffect, useCallback } from 'react';
import patientService from '../services/patientService';

/**
 * Hook personnalisé pour gérer les patients
 */
export const usePatients = (autoFetch = true) => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Récupérer tous les patients
  const fetchPatients = useCallback(async (searchTerm = '') => {
    setLoading(true);
    setError(null);
    try {
      const response = await patientService.getAll(searchTerm);
      setPatients(response.data.patients);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des patients');
    } finally {
      setLoading(false);
    }
  }, []);

  // Créer un patient
  const createPatient = useCallback(async (patientData) => {
    try {
      const response = await patientService.create(patientData);
      await fetchPatients(); // Recharger la liste
      return { success: true, data: response.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors de la création',
        errors: err.response?.data?.errors,
      };
    }
  }, [fetchPatients]);

  // Mettre à jour un patient
  const updatePatient = useCallback(async (id, patientData) => {
    try {
      const response = await patientService.update(id, patientData);
      await fetchPatients(); // Recharger la liste
      return { success: true, data: response.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors de la mise à jour',
      };
    }
  }, [fetchPatients]);

  // Supprimer un patient
  const deletePatient = useCallback(async (id) => {
    try {
      await patientService.delete(id);
      await fetchPatients(); // Recharger la liste
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors de la suppression',
      };
    }
  }, [fetchPatients]);

  // Charger les patients au montage si autoFetch est activé
  useEffect(() => {
    if (autoFetch) {
      fetchPatients();
    }
  }, [autoFetch, fetchPatients]);

  return {
    patients,
    loading,
    error,
    fetchPatients,
    createPatient,
    updatePatient,
    deletePatient,
  };
};
