import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Phone, ArrowRight } from 'lucide-react';
import { formatDate, formatTime } from '../../utils/formatters';
import Badge from '../common/Badge';

const UpcomingAppointments = ({ appointments = [] }) => {
  const navigate = useNavigate();

  if (appointments.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Prochains Rendez-vous
        </h3>
        <div className="text-center py-8">
          <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Aucun rendez-vous prévu</p>
          <button
            onClick={() => navigate('/appointments')}
            className="mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Créer un rendez-vous
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Prochains Rendez-vous
        </h3>
        <button
          onClick={() => navigate('/appointments')}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
        >
          <span>Voir tout</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer border border-gray-100"
            onClick={() => navigate('/appointments')}
          >
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {appointment.patient.firstName} {appointment.patient.lastName}
                  </p>
                  <div className="flex items-center space-x-3 mt-1">
                    <div className="flex items-center text-xs text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {formatDate(appointment.startAt, { 
                        month: 'short', 
                        day: 'numeric' 
                      })} à {formatTime(appointment.startAt)}
                    </div>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">
                      {appointment.durationMinutes} min
                    </span>
                  </div>
                  {appointment.patient.phone && (
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Phone className="h-3 w-3 mr-1" />
                      {appointment.patient.phone}
                    </div>
                  )}
                </div>
                <Badge status={appointment.status} size="sm" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingAppointments;
