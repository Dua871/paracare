import React from 'react';
import { Calendar, Clock, User, FileText, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import Badge from '../common/Badge';
import { formatDate, formatTime, formatDuration } from '../../utils/formatters';
import { APPOINTMENT_STATUS } from '../../utils/constants';

const AppointmentCard = ({ appointment, onEdit, onDelete, onChangeStatus }) => {
  const handleStatusChange = (newStatus) => {
    if (onChangeStatus) {
      onChangeStatus(appointment.id, newStatus);
    }
  };

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        {/* Informations principales */}
        <div className="flex-1">
          {/* Patient */}
          <div className="flex items-center mb-3">
            <div className="flex-shrink-0 w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary-600" />
            </div>
            <div className="ml-3">
              <h3 className="text-lg font-semibold text-gray-900">
                {appointment.patient?.firstName} {appointment.patient?.lastName}
              </h3>
              <Badge status={appointment.status} />
            </div>
          </div>

          {/* Détails */}
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2 text-gray-400" />
              {formatDate(appointment.startAt)}
            </div>

            <div className="flex items-center text-sm text-gray-600">
              <Clock className="w-4 h-4 mr-2 text-gray-400" />
              {formatTime(appointment.startAt)} • {formatDuration(appointment.durationMinutes)}
            </div>

            {appointment.note && (
              <div className="flex items-start text-sm text-gray-600">
                <FileText className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                <span className="line-clamp-2">{appointment.note}</span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col space-y-2 ml-4">
          <button
            onClick={() => onEdit(appointment)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Modifier"
          >
            <Edit className="w-5 h-5" />
          </button>

          {appointment.status === APPOINTMENT_STATUS.SCHEDULED && (
            <button
              onClick={() => handleStatusChange(APPOINTMENT_STATUS.COMPLETED)}
              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="Marquer comme terminé"
            >
              <CheckCircle className="w-5 h-5" />
            </button>
          )}

          {appointment.status === APPOINTMENT_STATUS.SCHEDULED && (
            <button
              onClick={() => handleStatusChange(APPOINTMENT_STATUS.CANCELLED)}
              className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
              title="Annuler"
            >
              <XCircle className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={() => onDelete(appointment)}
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

export default AppointmentCard;
