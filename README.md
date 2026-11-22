# ParaCare - Logiciel de Gestion pour Professionnels Paramédicaux

## 📋 Description

ParaCare est une application SaaS moderne permettant aux professionnels paramédicaux (kinésithérapeutes, orthophonistes, psychologues, diététiciens, etc.) de gérer leur cabinet, leurs patients et leurs rendez-vous de manière simple et efficace.

## 🎯 Fonctionnalités Principales

- **Authentification sécurisée** : Inscription, connexion, gestion de profil
- **Dashboard** : Vue d'ensemble de l'activité du cabinet
- **Gestion des patients** : Ajout, modification, recherche de patients
- **Gestion des rendez-vous** : Création, modification, annulation
- **Planning interactif** : Vues journalière, hebdomadaire et mensuelle
- **Multi-tenant** : Isolation complète des données par professionnel

## 🛠️ Stack Technique

- **Frontend** : React.js + Vite + Tailwind CSS
- **Backend** : Node.js + Express.js
- **Base de données** : PostgreSQL
- **ORM** : Prisma
- **Authentification** : JWT
- **Calendrier** : FullCalendar
- **Icônes** : Lucide React

## 📦 Prérequis

- Node.js (v18 ou supérieur)
- PostgreSQL (v14 ou supérieur)
- npm ou yarn

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone <repository-url>
cd paracare
```

### 2. Configuration du Backend

```bash
cd backend
npm install
```

Créer un fichier `.env` basé sur `.env.example` :

```env
DATABASE_URL="postgresql://user:password@localhost:5432/paracare"
JWT_SECRET="votre_secret_jwt_très_sécurisé"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
```

Initialiser la base de données :

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Démarrer le serveur :

```bash
npm run dev
```

Le backend sera accessible sur `http://localhost:5000`

### 3. Configuration du Frontend

```bash
cd ../frontend
npm install
```

Créer un fichier `.env` basé sur `.env.example` :

```env
VITE_API_URL=http://localhost:5000/api
```

Démarrer l'application :

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 📁 Structure du Projet

```
paracare/
├── backend/           # API REST Node.js + Express
│   ├── src/
│   │   ├── config/    # Configuration
│   │   ├── controllers/ # Logique métier
│   │   ├── middlewares/ # Authentification, validation
│   │   ├── routes/    # Routes API
│   │   ├── validators/ # Validation des données
│   │   └── utils/     # Fonctions utilitaires
│   └── prisma/        # Schéma et migrations
│
└── frontend/          # Application React
    └── src/
        ├── components/ # Composants réutilisables
        ├── pages/     # Pages de l'application
        ├── services/  # Appels API
        ├── contexts/  # Gestion d'état (Auth)
        └── hooks/     # Custom hooks
```

## 🔒 Sécurité

- Mots de passe hashés avec bcrypt
- Authentification JWT avec tokens sécurisés
- Validation des données côté serveur
- Protection contre les injections SQL (Prisma)
- Isolation stricte des données par professionnel
- CORS configuré
- Variables sensibles dans .env

## 🧪 Données de Test

Des données de démonstration fictives seront disponibles via un script de seed :

```bash
cd backend
npx prisma db seed
```

**⚠️ Important** : Ne jamais utiliser de données médicales réelles pour les tests.

## 📝 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur
- `PUT /api/auth/profile` - Mise à jour du profil

### Patients
- `GET /api/patients` - Liste des patients
- `POST /api/patients` - Créer un patient
- `GET /api/patients/:id` - Détails d'un patient
- `PUT /api/patients/:id` - Modifier un patient
- `DELETE /api/patients/:id` - Supprimer un patient

### Rendez-vous
- `GET /api/appointments` - Liste des rendez-vous
- `POST /api/appointments` - Créer un rendez-vous
- `GET /api/appointments/:id` - Détails d'un rendez-vous
- `PUT /api/appointments/:id` - Modifier un rendez-vous
- `DELETE /api/appointments/:id` - Supprimer un rendez-vous
- `PATCH /api/appointments/:id/status` - Changer le statut

### Dashboard
- `GET /api/dashboard/stats` - Statistiques du dashboard

## 🌐 Déploiement

Instructions de déploiement à venir pour :
- Backend : Railway, Render, ou Heroku
- Frontend : Vercel, Netlify
- Base de données : PostgreSQL managé (Supabase, Neon, etc.)

## 📄 Licence

Ce projet est un MVP développé pour démonstration.

## 👨‍💻 Support

Pour toute question ou problème, veuillez ouvrir une issue sur le repository.
