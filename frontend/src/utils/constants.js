/**
 * Constantes de l'application
 */

// Statuts des rendez-vous
export const APPOINTMENT_STATUS = {
  SCHEDULED: 'SCHEDULED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  NO_SHOW: 'NO_SHOW',
};

// Labels des statuts en français
export const APPOINTMENT_STATUS_LABELS = {
  SCHEDULED: 'Prévu',
  COMPLETED: 'Terminé',
  CANCELLED: 'Annulé',
  NO_SHOW: 'Absent',
};

// Couleurs des statuts
export const APPOINTMENT_STATUS_COLORS = {
  SCHEDULED: {
    bg: 'bg-blue-100',
    text: 'text-blue-800',
    border: 'border-blue-200',
  },
  COMPLETED: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-200',
  },
  CANCELLED: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    border: 'border-red-200',
  },
  NO_SHOW: {
    bg: 'bg-yellow-100',
    text: 'text-yellow-800',
    border: 'border-yellow-200',
  },
};

// Durées de rendez-vous prédéfinies (en minutes)
export const DEFAULT_DURATIONS = [
  { value: 15, label: '15 minutes' },
  { value: 30, label: '30 minutes' },
  { value: 45, label: '45 minutes' },
  { value: 60, label: '1 heure' },
  { value: 90, label: '1h30' },
  { value: 120, label: '2 heures' },
];

// Spécialités paramédicales
export const SPECIALTIES = [
  'Kinésithérapeute',
  'Orthophoniste',
  'Psychologue',
  'Diététicien',
  'Ergothérapeute',
  'Ostéopathe',
  'Infirmier',
  'Autre',
];
