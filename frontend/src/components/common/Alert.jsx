import React from 'react';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';

const Alert = ({ type = 'info', message, onClose, className = '' }) => {
  const types = {
    error: {
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-800',
      Icon: AlertCircle,
      iconColor: 'text-red-500',
    },
    success: {
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-800',
      Icon: CheckCircle,
      iconColor: 'text-green-500',
    },
    info: {
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-800',
      Icon: Info,
      iconColor: 'text-blue-500',
    },
  };

  const { bgColor, borderColor, textColor, Icon, iconColor } = types[type];

  return (
    <div
      className={`${bgColor} border ${borderColor} ${textColor} px-4 py-3 rounded-lg flex items-start ${className}`}
    >
      <Icon className={`${iconColor} w-5 h-5 mr-3 flex-shrink-0 mt-0.5`} />
      <div className="flex-1">{message}</div>
      {onClose && (
        <button
          onClick={onClose}
          className={`${textColor} hover:opacity-70 ml-3`}
        >
          <X className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default Alert;
