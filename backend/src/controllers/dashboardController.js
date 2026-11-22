import prisma from '../config/database.js';

/**
 * Obtenir les statistiques du dashboard
 */
export const getDashboardStats = async (req, res) => {
  try {
    const professionalId = req.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Statistiques parallèles pour optimiser les performances
    const [
      totalPatients,
      totalAppointments,
      todayAppointments,
      upcomingAppointments,
      completedAppointments,
      cancelledAppointments,
      noShowAppointments,
      recentPatients,
      nextAppointments,
    ] = await Promise.all([
      // Total des patients
      prisma.patient.count({
        where: { professionalId },
      }),

      // Total des rendez-vous
      prisma.appointment.count({
        where: { professionalId },
      }),

      // Rendez-vous d'aujourd'hui
      prisma.appointment.count({
        where: {
          professionalId,
          startAt: {
            gte: today,
            lt: tomorrow,
          },
        },
      }),

      // Rendez-vous à venir (futurs et prévus)
      prisma.appointment.count({
        where: {
          professionalId,
          startAt: { gte: new Date() },
          status: 'SCHEDULED',
        },
      }),

      // Rendez-vous terminés
      prisma.appointment.count({
        where: {
          professionalId,
          status: 'COMPLETED',
        },
      }),

      // Rendez-vous annulés
      prisma.appointment.count({
        where: {
          professionalId,
          status: 'CANCELLED',
        },
      }),

      // Patients absents
      prisma.appointment.count({
        where: {
          professionalId,
          status: 'NO_SHOW',
        },
      }),

      // 5 derniers patients créés
      prisma.patient.findMany({
        where: { professionalId },
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          phone: true,
          createdAt: true,
        },
      }),

      // 5 prochains rendez-vous
      prisma.appointment.findMany({
        where: {
          professionalId,
          startAt: { gte: new Date() },
          status: 'SCHEDULED',
        },
        orderBy: { startAt: 'asc' },
        take: 5,
        include: {
          patient: {
            select: {
              firstName: true,
              lastName: true,
              phone: true,
            },
          },
        },
      }),
    ]);

    // Statistiques par semaine (7 derniers jours)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const appointmentsByDay = await prisma.appointment.groupBy({
      by: ['startAt'],
      where: {
        professionalId,
        startAt: {
          gte: sevenDaysAgo,
          lt: tomorrow,
        },
      },
      _count: true,
    });

    // Transformer les données pour le graphique
    const dailyStats = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      const dateKey = date.toISOString().split('T')[0];
      dailyStats[dateKey] = 0;
    }

    appointmentsByDay.forEach((item) => {
      const date = new Date(item.startAt);
      date.setHours(0, 0, 0, 0);
      const dateKey = date.toISOString().split('T')[0];
      if (dailyStats[dateKey] !== undefined) {
        dailyStats[dateKey]++;
      }
    });

    // Calculer les taux
    const totalCompletedAndNoShow = completedAppointments + noShowAppointments;
    const completionRate = totalCompletedAndNoShow > 0 
      ? Math.round((completedAppointments / totalCompletedAndNoShow) * 100) 
      : 0;

    const noShowRate = totalCompletedAndNoShow > 0
      ? Math.round((noShowAppointments / totalCompletedAndNoShow) * 100)
      : 0;

    res.json({
      success: true,
      data: {
        overview: {
          totalPatients,
          totalAppointments,
          todayAppointments,
          upcomingAppointments,
          completedAppointments,
          cancelledAppointments,
          noShowAppointments,
          completionRate,
          noShowRate,
        },
        recentPatients,
        nextAppointments,
        dailyStats: Object.entries(dailyStats).map(([date, count]) => ({
          date,
          count,
        })),
      },
    });
  } catch (error) {
    console.error('Erreur getDashboardStats:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des statistiques',
      error: error.message,
    });
  }
};
