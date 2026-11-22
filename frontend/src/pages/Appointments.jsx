import React, { useState } from 'react';
import { Calendar as CalendarIcon, Plus, Filter } from 'lucide-react';
import { useAppointments } from '../hooks/useAppointments';
import AppointmentCard from '../components/appointments/AppointmentCard';
import AppointmentForm from '../components/appointments/AppointmentForm';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import Select from '../components/common/Select';
import { APPOINTMENT_STATUS, APPOINTMENT_STATUS_LABELS } from '../utils/constants';

const Appointments = () => {
  const [filters, setFilters] = useState({ status: APPOINTMENT_STATUS.SCHEDULED });
  const {
    appointments,
    loading,
    error,
    createAppointment,
    updateAppointment,
    changeStatus,
    deleteAppointment,
  } = useAppointments(true, filters);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Filtrer par statut
  const handleFilterChange = (e) => {
    const newFilters = { ...filters, status: e.target.value || undefined };
    setFilters(newFilters);
  };

  // Ouvrir le modal de création
  const handleOpenCreate = () => {
    setSelectedAppointment(null);
    setIsCreateModalOpen(true);
  };

  // Ouvrir le modal d'édition
  const handleOpenEdit = (appointment) => {
    setSelectedAppointment(appointment);
    setIsEditModalOpen(true);
  };

  // Ouvrir le dialog de suppression
  const handleOpenDelete = (appointment) => {
    setSelectedAppointment(appointment);
    setIsDeleteDialogOpen(true);
  };

  // Créer un rendez-vous
  const handleCreate = async (appointmentData) => {
    setFormLoading(true);
    const result = await createAppointment(appointmentData);
    setFormLoading(false);

    if (result.success) {
      setIsCreateModalOpen(false);
      setSuccessMessage('Rendez-vous créé avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    }

    return result;
  };

  // Mettre à jour un rendez-vous
  const handleUpdate = async (appointmentData) => {
    setFormLoading(true);
    const result = await updateAppointment(selectedAppointment.id, appointmentData);
    setFormLoading(false);

    if (result.success) {
      setIsEditModalOpen(false);
      setSelectedAppointment(null);
      setSuccessMessage('Rendez-vous mis à jour avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    }

    return result;
  };

  // Changer le statut
  const handleChangeStatus = async (id, status) => {
    const result = await changeStatus(id, status);
    if (result.success) {
      setSuccessMessage('Statut mis à jour avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      alert(result.message);
    }
  };

  // Supprimer un rendez-vous
  const handleDelete = async () => {
    setFormLoading(true);
    const result = await deleteAppointment(selectedAppointment.id);
    setFormLoading(false);

    if (result.success) {
      setIsDeleteDialogOpen(false);
      setSelectedAppointment(null);
      setSuccessMessage('Rendez-vous supprimé avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      alert(result.message);
    }
  };

  // Options de filtre
  const statusFilterOptions = [
    { value: '', label: 'Tous les statuts' },
    ...Object.entries(APPOINTMENT_STATUS_LABELS).map(([value, label]) => ({
      value,
      label,
    })),
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <CalendarIcon className="w-8 h-8 mr-3 text-primary-600" />
                Mes Rendez-vous
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {appointments.length} rendez-vous affichés
              </p>
            </div>
            <Button onClick={handleOpenCreate}>
              <Plus className="w-5 h-5 mr-2" />
              Nouveau Rendez-vous
            </Button>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Message de succès */}
        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            onClose={() => setSuccessMessage('')}
            className="mb-6"
          />
        )}

        {/* Filtres */}
        <div className="mb-6 flex items-center space-x-4">
          <div className="flex items-center">
            <Filter className="w-5 h-5 text-gray-400 mr-2" />
            <span className="text-sm font-medium text-gray-700">Filtrer par :</span>
          </div>
          <div className="w-64">
            <Select
              name="statusFilter"
              value={filters.status || ''}
              onChange={handleFilterChange}
              options={statusFilterOptions}
            />
          </div>
        </div>

        {/* Erreur */}
        {error && <Alert type="error" message={error} className="mb-6" />}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        )}

        {/* Liste des rendez-vous */}
        {!loading && appointments.length === 0 && (
          <div className="text-center py-12">
            <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun rendez-vous</h3>
            <p className="mt-1 text-sm text-gray-500">
              {filters.status
                ? 'Aucun rendez-vous ne correspond à ce filtre'
                : 'Commencez par créer votre premier rendez-vous'}
            </p>
            {!filters.status && (
              <div className="mt-6">
                <Button onClick={handleOpenCreate}>
                  <Plus className="w-5 h-5 mr-2" />
                  Créer un rendez-vous
                </Button>
              </div>
            )}
          </div>
        )}

        {!loading && appointments.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onEdit={handleOpenEdit}
                onDelete={handleOpenDelete}
                onChangeStatus={handleChangeStatus}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal de création */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Nouveau Rendez-vous"
      >
        <AppointmentForm
          onSubmit={handleCreate}
          onCancel={() => setIsCreateModalOpen(false)}
          loading={formLoading}
        />
      </Modal>

      {/* Modal d'édition */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedAppointment(null);
        }}
        title="Modifier le Rendez-vous"
      >
        <AppointmentForm
          appointment={selectedAppointment}
          onSubmit={handleUpdate}
          onCancel={() => {
            setIsEditModalOpen(false);
            setSelectedAppointment(null);
          }}
          loading={formLoading}
        />
      </Modal>

      {/* Dialog de confirmation de suppression */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setSelectedAppointment(null);
        }}
        onConfirm={handleDelete}
        title="Supprimer le rendez-vous"
        message={
          selectedAppointment
            ? `Êtes-vous sûr de vouloir supprimer ce rendez-vous avec ${selectedAppointment.patient?.firstName} ${selectedAppointment.patient?.lastName} ? Cette action est irréversible.`
            : ''
        }
        confirmText="Supprimer"
        loading={formLoading}
      />
    </div>
  );
};

export default Appointments;
