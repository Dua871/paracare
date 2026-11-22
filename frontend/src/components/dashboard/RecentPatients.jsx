import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Phone, ArrowRight } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

const RecentPatients = ({ patients = [] }) => {
  const navigate = useNavigate();

  if (patients.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Patients Récents
        </h3>
        <div className="text-center py-8">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Aucun patient enregistré</p>
          <button
            onClick={() => navigate('/patients')}
            className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Ajouter un patient
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Patients Récents
        </h3>
        <button
          onClick={() => navigate('/patients')}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
        >
          <span>Voir tout</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3">
        {patients.map((patient) => (
          <div
            key={patient.id}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100"
            onClick={() => navigate(`/patients/${patient.id}`)}
          >
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600 font-semibold text-sm">
                  {patient.firstName.charAt(0)}
                  {patient.lastName.charAt(0)}
                </span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {patient.firstName} {patient.lastName}
              </p>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <Phone className="h-3 w-3" />
                <span>{patient.phone}</span>
              </div>
            </div>
            <div className="text-xs text-gray-400">
              {formatDate(patient.createdAt, { month: 'short', day: 'numeric' })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentPatients;
