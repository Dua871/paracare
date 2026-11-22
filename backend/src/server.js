import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createHmac, timingSafeEqual } from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { errorHandler } from './middlewares/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';
const isProduction = process.env.NODE_ENV === 'production';

if (isProduction) {
  const missingVariables = ['DATABASE_URL', 'JWT_SECRET']
    .filter((name) => !process.env[name]);
  if (missingVariables.length) {
    throw new Error(`Missing required production environment variables: ${missingVariables.join(', ')}`);
  }
  if (process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters in production');
  }
}

const allowedOrigins = (process.env.FRONTEND_URL || (isProduction ? '' : 'http://localhost:5173'))
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map((origin) => new URL(origin).origin);

if (isProduction && allowedOrigins.some((origin) => !origin.startsWith('https://'))) {
  throw new Error('All FRONTEND_URL origins must use HTTPS in production');
}

const isLanOrigin = (origin) =>
  /^https?:\/\/(?:localhost|127(?:\.\d{1,3}){3}|10(?:\.\d{1,3}){3}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2}|192\.168(?:\.\d{1,3}){2})(:\d+)?$/.test(origin);

// Middlewares globaux
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      'style-src': ["'self'", "'unsafe-inline'"],
      'style-src-attr': ["'unsafe-inline'"],
    },
  },
}));
app.use((req, res, next) => {
  const expectedPassword = process.env.DEMO_ACCESS_PASSWORD;
  if (!expectedPassword || req.path === '/health') {
    next();
    return;
  }

  const expectedCookie = createHmac('sha256', expectedPassword)
    .update('paracare-demo-access')
    .digest('hex');
  const cookie = req.headers.cookie
    ?.split(';')
    .map((item) => item.trim())
    .find((item) => item.startsWith('paracare_demo_access='))
    ?.slice('paracare_demo_access='.length);

  if (
    cookie
    && cookie.length === expectedCookie.length
    && timingSafeEqual(Buffer.from(cookie), Buffer.from(expectedCookie))
  ) {
    next();
    return;
  }

  const authorization = req.headers.authorization;
  if (authorization?.startsWith('Basic ')) {
    const credentials = Buffer.from(authorization.slice(6), 'base64').toString('utf8');
    const separatorIndex = credentials.indexOf(':');
    const username = credentials.slice(0, separatorIndex);
    const password = credentials.slice(separatorIndex + 1);
    const providedPassword = Buffer.from(password);
    const expectedPasswordBuffer = Buffer.from(expectedPassword);

    if (
      separatorIndex >= 0
      && username === 'demo'
      && providedPassword.length === expectedPasswordBuffer.length
      && timingSafeEqual(providedPassword, expectedPasswordBuffer)
    ) {
      res.append(
        'Set-Cookie',
        `paracare_demo_access=${expectedCookie}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=28800`,
      );
      next();
      return;
    }
  }

  res.setHeader('WWW-Authenticate', 'Basic realm="ParaCare staging", charset="UTF-8"');
  res.status(401).send('Authentification de démonstration requise');
});
if (!isProduction || allowedOrigins.length > 0) {
  app.use(cors({
    origin: (origin, callback) => {
      if (
        !origin
        || allowedOrigins.includes(origin)
        || (!isProduction && isLanOrigin(origin))
      ) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    credentials: true
  }));
}
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

if (process.env.TRUST_PROXY) {
  app.set('trust proxy', Number(process.env.TRUST_PROXY) || process.env.TRUST_PROXY);
}

// Route de santé
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'ParaCare API is running',
    timestamp: new Date().toISOString()
  });
});

// Routes API
app.get('/api', (req, res) => {
  res.json({
    message: 'ParaCare API v1.0',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/me',
        updateProfile: 'PUT /api/auth/profile',
        changePassword: 'PUT /api/auth/password',
      },
      patients: {
        list: 'GET /api/patients',
        search: 'GET /api/patients?search=term',
        stats: 'GET /api/patients/stats',
        create: 'POST /api/patients',
        getById: 'GET /api/patients/:id',
        update: 'PUT /api/patients/:id',
        delete: 'DELETE /api/patients/:id',
      },
      appointments: {
        list: 'GET /api/appointments',
        filter: 'GET /api/appointments?patientId=uuid&status=SCHEDULED',
        stats: 'GET /api/appointments/stats',
        create: 'POST /api/appointments',
        getById: 'GET /api/appointments/:id',
        update: 'PUT /api/appointments/:id',
        changeStatus: 'PATCH /api/appointments/:id/status',
        delete: 'DELETE /api/appointments/:id',
      },
      dashboard: '/api/dashboard (à venir)'
    }
  });
});

// Routes d'authentification
app.use('/api/auth', authRoutes);

// Routes des patients
app.use('/api/patients', patientRoutes);

// Routes des rendez-vous
app.use('/api/appointments', appointmentRoutes);

// Routes du dashboard
app.use('/api/dashboard', dashboardRoutes);

// Servir le build React en installation réseau locale
const frontendDist = path.resolve(process.cwd(), '../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));

  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      next();
      return;
    }
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// Route 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route non trouvée',
    error: 'NOT_FOUND'
  });
});

// Gestion des erreurs
app.use(errorHandler);

// Démarrage du serveur
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, HOST, () => {
    console.log(`🚀 Server is running on http://${HOST}:${PORT}`);
    console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health`);
  });
}

export default app;
