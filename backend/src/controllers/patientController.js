import prisma from '../config/database.js';
import { AppError } from '../middlewares/errorHandler.js';

/**
 * Récupérer tous les patients du professionnel connecté
 * GET /api/patients
 */
export const getPatients = async (req, res, next) => {
  try {
    const professionalId = req.user.id;
    const { search } = req.query;

    // Construire les conditions de recherche
    const whereClause = {
      professionalId,
    };

    // Ajouter la recherche si présente
    if (search) {
      whereClause.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { phone: { contains: search } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Récupérer les patients
    const patients = await prisma.patient.findMany({
      where: whereClause,
      orderBy: [
        { lastName: 'asc' },
        { firstName: 'asc' },
      ],
      include: {
        _count: {
          select: { appointments: true },
        },
      },
    });

    res.json({
      success: true,
      data: {
        patients,
        count: patients.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Récupérer un patient par ID
 * GET /api/patients/:id
 */
export const getPatientById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const professionalId = req.user.id;

    const patient = await prisma.patient.findFirst({
      where: {
        id,
        professionalId, // Sécurité : vérifier que le patient appartient au professionnel
      },
      include: {
        appointments: {
          orderBy: { startAt: 'desc' },
          take: 10, // Limiter aux 10 derniers rendez-vous
        },
        _count: {
          select: { appointments: true },
        },
      },
    });

    if (!patient) {
      throw new AppError('Patient non trouvé', 404, 'PATIENT_NOT_FOUND');
    }

    res.json({
      success: true,
      data: { patient },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Créer un nouveau patient
 * POST /api/patients
 */
export const createPatient = async (req, res, next) => {
  try {
    const professionalId = req.user.id;
    const { firstName, lastName, phone, email, birthDate } = req.body;

    // Créer le patient
    const patient = await prisma.patient.create({
      data: {
        professionalId,
        firstName,
        lastName,
        phone,
        email: email || null,
        birthDate: birthDate ? new Date(birthDate) : null,
      },
      include: {
        _count: {
          select: { appointments: true },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: 'Patient créé avec succès',
      data: { patient },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Mettre à jour un patient
 * PUT /api/patients/:id
 */
export const updatePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const professionalId = req.user.id;
    const { firstName, lastName, phone, email, birthDate } = req.body;

    // Vérifier que le patient existe et appartient au professionnel
    const existingPatient = await prisma.patient.findFirst({
      where: { id, professionalId },
    });

    if (!existingPatient) {
      throw new AppError('Patient non trouvé', 404, 'PATIENT_NOT_FOUND');
    }

    // Préparer les données à mettre à jour
    const updateData = {};
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (phone !== undefined) updateData.phone = phone;
    if (email !== undefined) updateData.email = email || null;
    if (birthDate !== undefined) updateData.birthDate = birthDate ? new Date(birthDate) : null;

    // Mettre à jour le patient
    const patient = await prisma.patient.update({
      where: { id },
      data: updateData,
      include: {
        _count: {
          select: { appointments: true },
        },
      },
    });

    res.json({
      success: true,
      message: 'Patient mis à jour avec succès',
      data: { patient },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Supprimer un patient
 * DELETE /api/patients/:id
 */
export const deletePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const professionalId = req.user.id;

    // Vérifier que le patient existe et appartient au professionnel
    const existingPatient = await prisma.patient.findFirst({
      where: { id, professionalId },
      include: {
        _count: {
          select: { appointments: true },
        },
      },
    });

    if (!existingPatient) {
      throw new AppError('Patient non trouvé', 404, 'PATIENT_NOT_FOUND');
    }

    // Vérifier si le patient a des rendez-vous
    if (existingPatient._count.appointments > 0) {
      throw new AppError(
        `Ce patient a ${existingPatient._count.appointments} rendez-vous. Supprimez d'abord les rendez-vous.`,
        400,
        'PATIENT_HAS_APPOINTMENTS'
      );
    }

    // Supprimer le patient
    await prisma.patient.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Patient supprimé avec succès',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Obtenir les statistiques des patients
 * GET /api/patients/stats
 */
export const getPatientStats = async (req, res, next) => {
  try {
    const professionalId = req.user.id;

    const [totalPatients, patientsThisMonth, patientsWithAppointments] = await Promise.all([
      // Total de patients
      prisma.patient.count({
        where: { professionalId },
      }),

      // Patients créés ce mois
      prisma.patient.count({
        where: {
          professionalId,
          createdAt: {
            gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        },
      }),

      // Patients avec rendez-vous actifs
      prisma.patient.count({
        where: {
          professionalId,
          appointments: {
            some: {
              startAt: {
                gte: new Date(),
              },
            },
          },
        },
      }),
    ]);

    res.json({
      success: true,
      data: {
        totalPatients,
        patientsThisMonth,
        patientsWithAppointments,
      },
    });
  } catch (error) {
    next(error);
  }
};
