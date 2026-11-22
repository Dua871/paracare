/**
 * Utilitaires de formatage
 */

/**
 * Formater une date en format lisible
 */
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return '-';
  
  const defaultOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    ...options,
  };
  
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('fr-FR', defaultOptions).format(date);
};

/**
 * Formater une heure
 */
export const formatTime = (dateString) => {
  if (!dateString) return '-';
  
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/**
 * Formater une date et heure complète
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return '-';
  
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

/**
 * Formater une date pour un input datetime-local
 */
export const formatDateTimeLocal = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

/**
 * Formater une durée en texte lisible
 */
export const formatDuration = (minutes) => {
  if (!minutes) return '-';
  
  if (minutes < 60) {
    return `${minutes} min`;
  }
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (mins === 0) {
    return `${hours}h`;
  }
  
  return `${hours}h${mins}`;
};

/**
 * Formater un numéro de téléphone
 */
export const formatPhone = (phone) => {
  if (!phone) return '-';
  
  // Enlever tous les espaces et caractères spéciaux
  const cleaned = phone.replace(/\D/g, '');
  
  // Format français : 06 12 34 56 78
  if (cleaned.length === 10) {
    return cleaned.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
  }
  
  return phone;
};

/**
 * Calculer l'âge à partir d'une date de naissance
 */
export const calculateAge = (birthDate) => {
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

/**
 * Vérifier si une date est aujourd'hui
 */
export const isToday = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Vérifier si une date est dans le futur
 */
export const isFuture = (dateString) => {
  return new Date(dateString) > new Date();
};

/**
 * Vérifier si une date est dans le passé
 */
export const isPast = (dateString) => {
  return new Date(dateString) < new Date();
};
