import prisma from '../config/database.js';
import { AppError } from '../middlewares/errorHandler.js';
import { checkAppointmentOverlap, calculateEndTime } from '../utils/dateTime.js';

/**
 * Récupérer tous les rendez-vous du professionnel
 * GET /api/appointments
 */
export const getAppointments = async (req, res, next) => {
  try {
    const professionalId = req.user.id;
    const { patientId, status, startDate, endDate } = req.query;

    // Construire les conditions de filtrage
    const whereClause = {
      professionalId,
    };

    if (patientId) {
      whereClause.patientId = patientId;
    }

    if (status) {
      whereClause.status = status;
    }

    if (startDate || endDate) {
      whereClause.startAt = {};
      if (startDate) {
        whereClause.startAt.gte = new Date(startDate);
      }
      if (endDate) {
        whereClause.startAt.lte = new Date(endDate);
      }
    }

    // Récupérer les rendez-vous
    const appointments = await prisma.appointment.findMany({
      where: whereClause,
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
          },
        },
      },
      orderBy: {
        startAt: 'asc',
      },
    });

    res.json({
      success: true,
      data: {
        appointments,
        count: appointments.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Récupérer un rendez-vous par ID
 * GET /api/appointments/:id
 */
export const getAppointmentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const professionalId = req.user.id;

    const appointment = await prisma.appointment.findFirst({
      where: {
        id,
        professionalId,
      },
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
            birthDate: true,
          },
        },
      },
    });

    if (!appointment) {
      throw new AppError('Rendez-vous non trouvé', 404, 'APPOINTMENT_NOT_FOUND');
    }

    res.json({
      success: true,
      data: { appointment },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Vérifier les chevauchements de rendez-vous
 */
const checkOverlaps = async (professionalId, startAt, durationMinutes, excludeAppointmentId = null) => {
  const startDate = new Date(startAt);
  const endDate = calculateEndTime(startDate, durationMinutes);

  // Récupérer tous les rendez-vous du professionnel pour la journée
  const dayStart = new Date(startDate);
  dayStart.setHours(0, 0, 0, 0);

  const dayEnd = new Date(startDate);
  dayEnd.setHours(23, 59, 59, 999);

  const existingAppointments = await prisma.appointment.findMany({
    where: {
      professionalId,
      status: {
        not: 'CANCELLED', // Ignorer les rendez-vous annulés
      },
      startAt: {
        gte: dayStart,
        lte: dayEnd,
      },
      ...(excludeAppointmentId && { id: { not: excludeAppointmentId } }),
    },
  });

  // Vérifier les chevauchements
  for (const existing of existingAppointments) {
    if (checkAppointmentOverlap(startDate, durationMinutes, existing.startAt, existing.durationMinutes)) {
      return {
        hasOverlap: true,
        conflictingAppointment: existing,
      };
    }
  }

  return { hasOverlap: false };
};

/**
 * Créer un nouveau rendez-vous
 * POST /api/appointments
 */
export const createAppointment = async (req, res, next) => {
  try {
    const professionalId = req.user.id;
    const { patientId, startAt, durationMinutes, note, status } = req.body;

    // Vérifier que le patient existe et appartient au professionnel
    const patient = await prisma.patient.findFirst({
      where: {
        id: patientId,
        professionalId,
      },
    });

    if (!patient) {
      throw new AppError('Patient non trouvé', 404, 'PATIENT_NOT_FOUND');
    }

    // Vérifier les chevauchements
    const overlapCheck = await checkOverlaps(professionalId, startAt, durationMinutes);
    if (overlapCheck.hasOverlap) {
      throw new AppError(
        'Ce créneau chevauche un rendez-vous existant',
        409,
        'APPOINTMENT_OVERLAP'
      );
    }

    // Créer le rendez-vous
    const appointment = await prisma.appointment.create({
      data: {
        professionalId,
        patientId,
        startAt: new Date(startAt),
        durationMinutes,
        note: note || null,
        status: status || 'SCHEDULED',
      },
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: 'Rendez-vous créé avec succès',
      data: { appointment },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Mettre à jour un rendez-vous
 * PUT /api/appointments/:id
 */
export const updateAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const professionalId = req.user.id;
    const { patientId, startAt, durationMinutes, note, status } = req.body;

    // Vérifier que le rendez-vous existe
    const existingAppointment = await prisma.appointment.findFirst({
      where: { id, professionalId },
    });

    if (!existingAppointment) {
      throw new AppError('Rendez-vous non trouvé', 404, 'APPOINTMENT_NOT_FOUND');
    }

    // Si on modifie le patient, vérifier qu'il appartient au professionnel
    if (patientId && patientId !== existingAppointment.patientId) {
      const patient = await prisma.patient.findFirst({
        where: {
          id: patientId,
          professionalId,
        },
      });

      if (!patient) {
        throw new AppError('Patient non trouvé', 404, 'PATIENT_NOT_FOUND');
      }
    }

    // Si on modifie l'heure ou la durée, vérifier les chevauchements
    if (startAt || durationMinutes) {
      const newStartAt = startAt ? new Date(startAt) : existingAppointment.startAt;
      const newDuration = durationMinutes || existingAppointment.durationMinutes;

      const overlapCheck = await checkOverlaps(professionalId, newStartAt, newDuration, id);
      if (overlapCheck.hasOverlap) {
        throw new AppError(
          'Ce créneau chevauche un rendez-vous existant',
          409,
          'APPOINTMENT_OVERLAP'
        );
      }
    }

    // Préparer les données à mettre à jour
    const updateData = {};
    if (patientId !== undefined) updateData.patientId = patientId;
    if (startAt !== undefined) updateData.startAt = new Date(startAt);
    if (durationMinutes !== undefined) updateData.durationMinutes = durationMinutes;
    if (note !== undefined) updateData.note = note || null;
    if (status !== undefined) updateData.status = status;

    // Mettre à jour le rendez-vous
    const appointment = await prisma.appointment.update({
      where: { id },
      data: updateData,
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
          },
        },
      },
    });

    res.json({
      success: true,
      message: 'Rendez-vous mis à jour avec succès',
      data: { appointment },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Changer le statut d'un rendez-vous
 * PATCH /api/appointments/:id/status
 */
export const changeAppointmentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const professionalId = req.user.id;

    // Vérifier que le rendez-vous existe
    const existingAppointment = await prisma.appointment.findFirst({
      where: { id, professionalId },
    });

    if (!existingAppointment) {
      throw new AppError('Rendez-vous non trouvé', 404, 'APPOINTMENT_NOT_FOUND');
    }

    // Mettre à jour le statut
    const appointment = await prisma.appointment.update({
      where: { id },
      data: { status },
      include: {
        patient: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            email: true,
          },
        },
      },
    });

    res.json({
      success: true,
      message: 'Statut mis à jour avec succès',
      data: { appointment },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Supprimer un rendez-vous
 * DELETE /api/appointments/:id
 */
export const deleteAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const professionalId = req.user.id;

    // Vérifier que le rendez-vous existe
    const existingAppointment = await prisma.appointment.findFirst({
      where: { id, professionalId },
    });

    if (!existingAppointment) {
      throw new AppError('Rendez-vous non trouvé', 404, 'APPOINTMENT_NOT_FOUND');
    }

    // Supprimer le rendez-vous
    await prisma.appointment.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Rendez-vous supprimé avec succès',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtenir les statistiques des rendez-vous
 * GET /api/appointments/stats
 */
export const getAppointmentStats = async (req, res, next) => {
  try {
    const professionalId = req.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [totalAppointments, todayAppointments, upcomingAppointments, cancelledAppointments] =
      await Promise.all([
        // Total de rendez-vous
        prisma.appointment.count({
          where: { professionalId },
        }),

        // Rendez-vous aujourd'hui
        prisma.appointment.count({
          where: {
            professionalId,
            startAt: {
              gte: today,
              lt: tomorrow,
            },
            status: { not: 'CANCELLED' },
          },
        }),

        // Rendez-vous à venir
        prisma.appointment.count({
          where: {
            professionalId,
            startAt: { gte: new Date() },
            status: 'SCHEDULED',
          },
        }),

        // Rendez-vous annulés
        prisma.appointment.count({
          where: {
            professionalId,
            status: 'CANCELLED',
          },
        }),
      ]);

    res.json({
      success: true,
      data: {
        totalAppointments,
        todayAppointments,
        upcomingAppointments,
        cancelledAppointments,
      },
    });
  } catch (error) {
    next(error);
  }
};
