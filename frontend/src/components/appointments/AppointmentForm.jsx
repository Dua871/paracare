import React, { useState, useEffect } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';
import Alert from '../common/Alert';
import { usePatients } from '../../hooks/usePatients';
import { DEFAULT_DURATIONS, APPOINTMENT_STATUS, APPOINTMENT_STATUS_LABELS } from '../../utils/constants';
import { formatDateTimeLocal } from '../../utils/formatters';

const AppointmentForm = ({ appointment, onSubmit, onCancel, loading }) => {
  const { patients, loading: loadingPatients } = usePatients();

  const [formData, setFormData] = useState({
    patientId: '',
    startAt: '',
    durationMinutes: 30,
    note: '',
    status: 'SCHEDULED',
  });

  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');

  // Pré-remplir le formulaire si on modifie un rendez-vous
  useEffect(() => {
    if (appointment) {
      setFormData({
        patientId: appointment.patientId || '',
        startAt: formatDateTimeLocal(appointment.startAt) || '',
        durationMinutes: appointment.durationMinutes || 30,
        note: appointment.note || '',
        status: appointment.status || 'SCHEDULED',
      });
    }
  }, [appointment]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setGeneralError('');
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.patientId) {
      newErrors.patientId = 'Le patient est requis';
    }

    if (!formData.startAt) {
      newErrors.startAt = 'La date et l\'heure sont requises';
    }

    if (!formData.durationMinutes || formData.durationMinutes < 5) {
      newErrors.durationMinutes = 'La durée doit être d\'au moins 5 minutes';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError('');

    // Validation côté client
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Préparer les données
    const dataToSubmit = {
      ...formData,
      durationMinutes: parseInt(formData.durationMinutes),
      startAt: new Date(formData.startAt).toISOString(),
    };

    const result = await onSubmit(dataToSubmit);

    if (!result.success) {
      if (result.errors && Array.isArray(result.errors)) {
        const serverErrors = {};
        result.errors.forEach((err) => {
          serverErrors[err.field] = err.message;
        });
        setErrors(serverErrors);
      } else {
        setGeneralError(result.message);
      }
    }
  };

  // Options de patients pour le select
  const patientOptions = patients.map((patient) => ({
    value: patient.id,
    label: `${patient.firstName} ${patient.lastName}`,
  }));

  // Options de statut
  const statusOptions = Object.entries(APPOINTMENT_STATUS_LABELS).map(([value, label]) => ({
    value,
    label,
  }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {generalError && (
        <Alert
          type="error"
          message={generalError}
          onClose={() => setGeneralError('')}
        />
      )}

      {loadingPatients ? (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      ) : (
        <>
          <Select
            label="Patient"
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            options={patientOptions}
            error={errors.patientId}
            required
            placeholder="Sélectionner un patient"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Date et heure"
              type="datetime-local"
              name="startAt"
              value={formData.startAt}
              onChange={handleChange}
              error={errors.startAt}
              required
            />

            <Select
              label="Durée"
              name="durationMinutes"
              value={formData.durationMinutes}
              onChange={handleChange}
              options={DEFAULT_DURATIONS}
              error={errors.durationMinutes}
              required
            />
          </div>

          <Select
            label="Statut"
            name="status"
            value={formData.status}
            onChange={handleChange}
            options={statusOptions}
            required
          />

          <div>
            <label htmlFor="note" className="label">
              Note (optionnelle)
            </label>
            <textarea
              id="note"
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows="3"
              className="input"
              placeholder="Ajouter une note administrative..."
              maxLength="500"
            />
            {errors.note && <p className="text-red-500 text-sm mt-1">{errors.note}</p>}
          </div>
        </>
      )}

      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" loading={loading} disabled={loadingPatients}>
          {appointment ? 'Mettre à jour' : 'Créer'}
        </Button>
      </div>
    </form>
  );
};

export default AppointmentForm;
