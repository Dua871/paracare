import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Phone, Mail, Calendar, MapPin, Edit, Trash2 } from 'lucide-react';
import patientService from '../services/patientService';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import PatientForm from '../components/patients/PatientForm';
import Alert from '../components/common/Alert';

const PatientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Charger les détails du patient
  useEffect(() => {
    const fetchPatient = async () => {
      try {
        setLoading(true);
        const response = await patientService.getById(id);
        setPatient(response.data.patient);
      } catch (err) {
        setError(err.response?.data?.message || 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    fetchPatient();
  }, [id]);

  // Mettre à jour le patient
  const handleUpdate = async (patientData) => {
    setFormLoading(true);
    try {
      const response = await patientService.update(id, patientData);
      setPatient(response.data.patient);
      setIsEditModalOpen(false);
      setSuccessMessage('Patient mis à jour avec succès');
      setTimeout(() => setSuccessMessage(''), 3000);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Erreur lors de la mise à jour',
      };
    } finally {
      setFormLoading(false);
    }
  };

  // Supprimer le patient
  const handleDelete = async () => {
    setFormLoading(true);
    try {
      await patientService.delete(id);
      navigate('/patients');
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur lors de la suppression');
      setFormLoading(false);
      setIsDeleteDialogOpen(false);
    }
  };

  // Calculer l'âge
  const calculateAge = (birthDate) => {
    if (!birthDate) return null;
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  // Formater la date
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Alert type="error" message={error || 'Patient non trouvé'} />
      </div>
    );
  }

  const age = calculateAge(patient.birthDate);

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => navigate('/patients')}
                className="mr-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {patient.firstName} {patient.lastName}
                </h1>
                {age && <p className="text-sm text-gray-500">{age} ans</p>}
              </div>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={() => setIsEditModalOpen(true)}>
                <Edit className="w-5 h-5 mr-2" />
                Modifier
              </Button>
              <Button variant="danger" onClick={() => setIsDeleteDialogOpen(true)}>
                <Trash2 className="w-5 h-5 mr-2" />
                Supprimer
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            onClose={() => setSuccessMessage('')}
            className="mb-6"
          />
        )}

        {/* Informations du patient */}
        <Card title="Informations Personnelles" className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start">
              <Phone className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-500">Téléphone</p>
                <p className="text-base text-gray-900">{patient.phone}</p>
              </div>
            </div>

            {patient.email && (
              <div className="flex items-start">
                <Mail className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <p className="text-base text-gray-900">{patient.email}</p>
                </div>
              </div>
            )}

            {patient.birthDate && (
              <div className="flex items-start">
                <Calendar className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Date de naissance</p>
                  <p className="text-base text-gray-900">{formatDate(patient.birthDate)}</p>
                </div>
              </div>
            )}

            <div className="flex items-start">
              <User className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-500">Créé le</p>
                <p className="text-base text-gray-900">{formatDate(patient.createdAt)}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Rendez-vous */}
        <Card title="Rendez-vous" className="mb-6">
          {patient.appointments && patient.appointments.length > 0 ? (
            <div className="space-y-3">
              {patient.appointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">
                      {formatDate(appointment.startAt)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {appointment.durationMinutes} minutes - {appointment.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">
              Aucun rendez-vous pour ce patient
            </p>
          )}
        </Card>
      </div>

      {/* Modal d'édition */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Modifier le Patient"
      >
        <PatientForm
          patient={patient}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditModalOpen(false)}
          loading={formLoading}
        />
      </Modal>

      {/* Dialog de suppression */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Supprimer le patient"
        message={`Êtes-vous sûr de vouloir supprimer ${patient.firstName} ${patient.lastName} ? Cette action est irréversible.`}
        confirmText="Supprimer"
        loading={formLoading}
      />
    </div>
  );
};

export default PatientDetails;
