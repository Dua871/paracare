import React from 'react';
import { User, Phone, Mail, Calendar, Trash2, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

const PatientCard = ({ patient, onEdit, onDelete }) => {
  const navigate = useNavigate();

  // Calculer l'âge si date de naissance disponible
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

  const age = calculateAge(patient.birthDate);

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        {/* Informations principales */}
        <div className="flex-1">
          <div className="flex items-center mb-3">
            <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-primary-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-gray-900">
                {patient.firstName} {patient.lastName}
              </h3>
              {age && (
                <p className="text-sm text-gray-500">{age} ans</p>
              )}
            </div>
          </div>

          {/* Coordonnées */}
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <Phone className="w-4 h-4 mr-2 text-gray-400" />
              {patient.phone}
            </div>

            {patient.email && (
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="w-4 h-4 mr-2 text-gray-400" />
                {patient.email}
              </div>
            )}

            {patient._count && (
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                {patient._count.appointments} rendez-vous
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-2 ml-4">
          <button
            onClick={() => navigate(`/patients/${patient.id}`)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Voir les détails"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={() => onEdit(patient)}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            title="Modifier"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button
            onClick={() => onDelete(patient)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Supprimer"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientCard;
