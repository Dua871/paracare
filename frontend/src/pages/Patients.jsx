import React, { useState } from 'react';
import { UserPlus, Search, Users as UsersIcon } from 'lucide-react';
import { usePatients } from '../hooks/usePatients';
import PatientCard from '../components/patients/PatientCard';
import PatientForm from '../components/patients/PatientForm';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';

const Patients = () => {
  const { patients, loading, error, fetchPatients, createPatient, updatePatient, deletePatient } =
    usePatients();

  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Gérer la recherche
  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    fetchPatients(value);
  };

  // Ouvrir le modal de création
  const handleOpenCreate = () => {
    setSelectedPatient(null);
    setIsCreateModalOpen(true);
  };

  // Ouvrir le modal d'édition
  const handleOpenEdit = (patient) => {
    setSelectedPatient(patient);
    setIsEditModalOpen(true);
  };

  // Ouvrir le dialog de suppression
  const handleOpenDelete = (patient) => {
    setSelectedPatient(patient);
    setIsDeleteDialogOpen(true);
  };

  // Créer un patient
  const handleCreate = async (patientData) => {
    setFormLoading(true);
    const result = await createPatient(patientData);
    setFormLoading(false);

    if (result.success) {
      setIsCreateModalOpen(false);
      setSuccessMessage('Patient créé avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    }

    return result;
  };

  // Mettre à jour un patient
  const handleUpdate = async (patientData) => {
    setFormLoading(true);
    const result = await updatePatient(selectedPatient.id, patientData);
    setFormLoading(false);

    if (result.success) {
      setIsEditModalOpen(false);
      setSelectedPatient(null);
      setSuccessMessage('Patient mis à jour avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    }

    return result;
  };

  // Supprimer un patient
  const handleDelete = async () => {
    setFormLoading(true);
    const result = await deletePatient(selectedPatient.id);
    setFormLoading(false);

    if (result.success) {
      setIsDeleteDialogOpen(false);
      setSelectedPatient(null);
      setSuccessMessage('Patient supprimé avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <UsersIcon className="w-8 h-8 mr-3 text-primary-600" />
                Mes Patients
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {patients.length} patient{patients.length > 1 ? 's' : ''} au total
              </p>
            </div>
            <Button onClick={handleOpenCreate}>
              <UserPlus className="w-5 h-5 mr-2" />
              Nouveau Patient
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

        {/* Barre de recherche */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher un patient (nom, prénom, téléphone, email)..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Erreur */}
        {error && (
          <Alert type="error" message={error} className="mb-6" />
        )}

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        )}

        {/* Liste des patients */}
        {!loading && patients.length === 0 && (
          <div className="text-center py-12">
            <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun patient</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm
                ? 'Aucun patient ne correspond à votre recherche'
                : 'Commencez par créer votre premier patient'}
            </p>
            {!searchTerm && (
              <div className="mt-6">
                <Button onClick={handleOpenCreate}>
                  <UserPlus className="w-5 h-5 mr-2" />
                  Créer un patient
                </Button>
              </div>
            )}
          </div>
        )}

        {!loading && patients.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((patient) => (
              <PatientCard
                key={patient.id}
                patient={patient}
                onEdit={handleOpenEdit}
                onDelete={handleOpenDelete}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal de création */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Nouveau Patient"
      >
        <PatientForm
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
          setSelectedPatient(null);
        }}
        title="Modifier le Patient"
      >
        <PatientForm
          patient={selectedPatient}
          onSubmit={handleUpdate}
          onCancel={() => {
            setIsEditModalOpen(false);
            setSelectedPatient(null);
          }}
          loading={formLoading}
        />
      </Modal>

      {/* Dialog de confirmation de suppression */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => {
          setIsDeleteDialogOpen(false);
          setSelectedPatient(null);
        }}
        onConfirm={handleDelete}
        title="Supprimer le patient"
        message={
          selectedPatient
            ? `Êtes-vous sûr de vouloir supprimer ${selectedPatient.firstName} ${selectedPatient.lastName} ? Cette action est irréversible.`
            : ''
        }
        confirmText="Supprimer"
        loading={formLoading}
      />
    </div>
  );
};

export default Patients;
