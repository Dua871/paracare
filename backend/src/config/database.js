import { PrismaClient } from '@prisma/client';

/**
 * Instance Prisma Client pour l'accès à la base de données
 */
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' 
    ? ['query', 'error', 'warn'] 
    : ['error'],
});

// Gestion de la fermeture propre de la connexion
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

export default prisma;
