/**
 * Utilitaires pour la gestion des dates et heures
 */

/**
 * Vérifier si deux rendez-vous se chevauchent
 */
export const checkAppointmentOverlap = (start1, duration1, start2, duration2) => {
  const end1 = new Date(start1.getTime() + duration1 * 60000); // Convertir minutes en millisecondes
  const end2 = new Date(start2.getTime() + duration2 * 60000);

  // Deux rendez-vous se chevauchent si :
  // - Le début du RDV1 est avant la fin du RDV2 ET
  // - La fin du RDV1 est après le début du RDV2
  return start1 < end2 && end1 > start2;
};

/**
 * Formater une date en ISO string pour la base de données
 */
export const formatDateForDB = (dateString) => {
  return new Date(dateString).toISOString();
};

/**
 * Calculer la fin d'un rendez-vous
 */
export const calculateEndTime = (startAt, durationMinutes) => {
  const start = new Date(startAt);
  return new Date(start.getTime() + durationMinutes * 60000);
};

/**
 * Vérifier si une date est dans le futur
 */
export const isFutureDate = (date) => {
  return new Date(date) > new Date();
};

/**
 * Vérifier si une date est dans le passé
 */
export const isPastDate = (date) => {
  return new Date(date) < new Date();
};

/**
 * Obtenir le début et la fin d'une journée
 */
export const getDayRange = (date) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(date);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Obtenir le début et la fin d'une semaine
 */
export const getWeekRange = (date) => {
  const current = new Date(date);
  const first = current.getDate() - current.getDay() + 1; // Lundi
  const last = first + 6; // Dimanche

  const start = new Date(current.setDate(first));
  start.setHours(0, 0, 0, 0);

  const end = new Date(current.setDate(last));
  end.setHours(23, 59, 59, 999);

  return { start, end };
};

/**
 * Obtenir le début et la fin d'un mois
 */
export const getMonthRange = (date) => {
  const current = new Date(date);
  const start = new Date(current.getFullYear(), current.getMonth(), 1);
  start.setHours(0, 0, 0, 0);

  const end = new Date(current.getFullYear(), current.getMonth() + 1, 0);
  end.setHours(23, 59, 59, 999);

  return { start, end };
};
