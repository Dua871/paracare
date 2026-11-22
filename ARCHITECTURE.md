# 🏗️ Architecture Technique - ParaCare

## Vue d'Ensemble

ParaCare est une application SaaS multi-tenant suivant une architecture **client-serveur** avec séparation stricte du frontend et du backend.

---

## 📊 Diagramme d'Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (Browser)                     │
│                                                          │
│  ┌────────────────────────────────────────────────┐   │
│  │           React.js Application                  │   │
│  │  - React Router (Navigation)                    │   │
│  │  - Context API (State Management)               │   │
│  │  - Tailwind CSS (Styling)                       │   │
│  │  - FullCalendar (Planning)                      │   │
│  │  - Axios (HTTP Client)                          │   │
│  └────────────────────────────────────────────────┘   │
│                        ↕ HTTP/HTTPS                     │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                    API SERVER (Node.js)                  │
│                                                          │
│  ┌────────────────────────────────────────────────┐   │
│  │              Express.js Backend                 │   │
│  │                                                 │   │
│  │  Layers:                                        │   │
│  │  1. Routes (Endpoints)                          │   │
│  │  2. Middlewares (Auth, Validation, Errors)      │   │
│  │  3. Controllers (Business Logic)                │   │
│  │  4. Prisma ORM (Data Access)                    │   │
│  └────────────────────────────────────────────────┘   │
│                        ↕ Prisma                         │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                   DATABASE (PostgreSQL)                  │
│                                                          │
│  Tables:                                                │
│  - professionals (Professionnels)                       │
│  - patients (Patients)                                  │
│  - appointments (Rendez-vous)                           │
└─────────────────────────────────────────────────────────┘
```

---

## 🎯 Principes Architecturaux

### 1. **Séparation Frontend/Backend**
- API REST indépendante (backend)
- Client web SPA (frontend)
- Communication via HTTP/JSON

### 2. **Architecture en Couches (Backend)**
```
Routes → Middlewares → Controllers → Prisma → Database
```

### 3. **Sécurité par Conception**
- Authentification JWT
- Hashage des mots de passe (bcrypt)
- Validation des données (express-validator)
- Isolation multi-tenant stricte
- Protection CORS

### 4. **Modularité et Maintenabilité**
- Code organisé par domaine fonctionnel
- Composants réutilisables
- Séparation des responsabilités

---

## 🗂️ Structure des Dossiers

### Backend (`/backend`)

```
backend/
├── src/
│   ├── config/              # Configuration globale
│   │   ├── database.js      # Prisma Client
│   │   └── jwt.js           # Configuration JWT
│   │
│   ├── controllers/         # Logique métier
│   │   ├── authController.js
│   │   ├── patientController.js
│   │   ├── appointmentController.js
│   │   └── dashboardController.js
│   │
│   ├── middlewares/         # Middlewares Express
│   │   ├── auth.js          # Vérification JWT
│   │   ├── validate.js      # Validation des données
│   │   └── errorHandler.js  # Gestion des erreurs
│   │
│   ├── routes/              # Définition des routes
│   │   ├── authRoutes.js
│   │   ├── patientRoutes.js
│   │   ├── appointmentRoutes.js
│   │   └── dashboardRoutes.js
│   │
│   ├── validators/          # Schémas de validation
│   │   ├── authValidators.js
│   │   ├── patientValidators.js
│   │   └── appointmentValidators.js
│   │
│   ├── utils/               # Fonctions utilitaires
│   │   ├── password.js      # Hashage bcrypt
│   │   ├── jwt.js           # Génération tokens
│   │   └── dateTime.js      # Manipulation dates
│   │
│   └── server.js            # Point d'entrée
│
├── prisma/
│   ├── schema.prisma        # Modèles de données
│   ├── migrations/          # Migrations SQL
│   └── seed.js              # Données de test
│
├── .env                     # Variables d'environnement
└── package.json
```

### Frontend (`/frontend`)

```
frontend/
├── public/                  # Fichiers statiques
│
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── layout/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Layout.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   └── Loader.jsx
│   │   │
│   │   ├── patients/
│   │   │   ├── PatientList.jsx
│   │   │   ├── PatientCard.jsx
│   │   │   └── PatientForm.jsx
│   │   │
│   │   └── appointments/
│   │       ├── AppointmentList.jsx
│   │       ├── AppointmentCard.jsx
│   │       └── AppointmentForm.jsx
│   │
│   ├── pages/               # Pages de l'application
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   │
│   │   ├── Dashboard.jsx
│   │   ├── Patients.jsx
│   │   ├── PatientDetails.jsx
│   │   ├── Appointments.jsx
│   │   ├── Planning.jsx
│   │   └── Settings.jsx
│   │
│   ├── contexts/            # Context API
│   │   └── AuthContext.jsx  # Gestion authentification
│   │
│   ├── services/            # Appels API
│   │   ├── api.js           # Configuration Axios
│   │   ├── authService.js
│   │   ├── patientService.js
│   │   ├── appointmentService.js
│   │   └── dashboardService.js
│   │
│   ├── hooks/               # Custom hooks
│   │   ├── useAuth.js
│   │   ├── usePatients.js
│   │   └── useAppointments.js
│   │
│   ├── utils/               # Utilitaires
│   │   ├── formatters.js    # Formatage dates, téléphones
│   │   ├── validators.js    # Validation formulaires
│   │   └── constants.js     # Constantes globales
│   │
│   ├── App.jsx              # Composant racine
│   ├── main.jsx             # Point d'entrée
│   └── index.css            # Styles Tailwind
│
├── .env                     # Variables d'environnement
└── package.json
```

---

## 🔄 Flux de Données

### 1. Authentification (Login)

```
User (Browser)
    ↓ POST /api/auth/login {email, password}
Express Router
    ↓
Auth Validator (express-validator)
    ↓
Auth Controller
    ↓ Prisma query
Database
    ↓ User found
Auth Controller
    ↓ bcrypt.compare()
    ↓ jwt.sign()
    ← Response {token, user}
User (Store token in localStorage)
```

### 2. Requête Protégée (Get Patients)

```
User (Browser)
    ↓ GET /api/patients
    ↓ Headers: {Authorization: "Bearer <token>"}
Express Router
    ↓
Auth Middleware
    ↓ jwt.verify()
    ↓ Attach user to req
Patient Controller
    ↓ Prisma query (filtered by professionalId)
Database
    ↓ Return patients
    ← Response {patients}
User (Display in UI)
```

---

## 🗄️ Modèle de Données

### Relations

```
Professional (1) ──── (N) Patient
      │
      │
      └──────────────── (N) Appointment
                              │
                              │
Patient (1) ──────────────── (N) Appointment
```

### Isolation Multi-Tenant

Chaque requête est **automatiquement filtrée** par `professionalId` :

```javascript
// ✅ Bon - Isolation automatique
const patients = await prisma.patient.findMany({
  where: { professionalId: req.user.id }
});

// ❌ Mauvais - Accès à tous les patients
const patients = await prisma.patient.findMany();
```

---

## 🔐 Sécurité

### 1. Authentification JWT

```
Login → Generate JWT → Store in localStorage → Send in headers
```

Structure du token :
```json
{
  "userId": "uuid",
  "email": "user@example.com",
  "iat": 1234567890,
  "exp": 1234567890
}
```

### 2. Hashage des Mots de Passe

```javascript
// Inscription
const hash = await bcrypt.hash(password, 10);

// Connexion
const isValid = await bcrypt.compare(password, hash);
```

### 3. Validation des Données

```javascript
// express-validator
body('email').isEmail(),
body('password').isLength({ min: 8 })
```

### 4. Protection CORS

```javascript
cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
})
```

---

## 🚀 Technologies Utilisées

| Couche | Technologie | Usage |
|--------|-------------|-------|
| **Frontend** | React 18 | UI Framework |
| | React Router 6 | Routing |
| | Tailwind CSS 3 | Styling |
| | FullCalendar 6 | Calendrier |
| | Axios | HTTP Client |
| | Lucide React | Icônes |
| **Backend** | Node.js 18+ | Runtime |
| | Express.js 4 | Web Framework |
| | Prisma 5 | ORM |
| | JWT | Authentication |
| | bcrypt | Password Hashing |
| | express-validator | Validation |
| **Database** | PostgreSQL 14+ | SGBD Relationnel |
| **DevOps** | Vite | Build Tool |
| | Nodemon | Hot Reload |

---

## 📈 Évolutivité

### Phase 1 (MVP - Actuelle)
- Authentification de base
- Gestion patients et rendez-vous
- Planning simple

### Phase 2 (Future)
- Notifications par email/SMS
- Facturation et paiements
- Documents et ordonnances
- Export des données

### Phase 3 (Future)
- Application mobile (React Native)
- API publique pour intégrations
- Analytics avancés
- Multi-praticiens (cabinets de groupe)

---

## 🎯 Bonnes Pratiques Appliquées

✅ Séparation des préoccupations (Separation of Concerns)
✅ DRY (Don't Repeat Yourself)
✅ KISS (Keep It Simple, Stupid)
✅ Sécurité par défaut (Security by Default)
✅ Isolation des données (Data Isolation)
✅ Validation stricte (Input Validation)
✅ Gestion d'erreurs centralisée (Error Handling)
✅ Code modulaire et testable (Modularity)

---

## 📚 Ressources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [JWT.io](https://jwt.io/)

---

**Date de création** : 2024  
**Version** : 1.0.0  
**Statut** : MVP en développement
