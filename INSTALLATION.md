# 📦 Guide d'Installation - ParaCare

## Étape 1 : Architecture et Initialisation ✅

Bienvenue dans le guide d'installation de ParaCare !

### ✅ Ce qui a été créé

```
paracare/
├── backend/                     ✅ API Node.js + Express
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js     # Configuration Prisma
│   │   ├── middlewares/
│   │   │   └── errorHandler.js # Gestion des erreurs
│   │   └── server.js           # Serveur Express
│   ├── prisma/
│   │   └── schema.prisma       # Schéma de BDD
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── frontend/                    ✅ Application React
│   ├── src/
│   │   ├── App.jsx             # Composant principal
│   │   ├── main.jsx            # Point d'entrée
│   │   └── index.css           # Styles Tailwind
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── README.md
└── INSTALLATION.md
```

---

## 🚀 Instructions d'Installation

### Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (v18 ou supérieur) - [Télécharger](https://nodejs.org/)
- **PostgreSQL** (v14 ou supérieur) - [Télécharger](https://www.postgresql.org/download/)
- **npm** (inclus avec Node.js)

Vérifiez vos versions :
```bash
node --version
npm --version
psql --version
```

---

### 📝 Étape 1 : Installation du Backend

#### 1.1 Installer les dépendances

Ouvrez un terminal dans le dossier `backend` :

```bash
cd backend
npm install
```

Cela installera :
- Express.js (serveur web)
- Prisma (ORM)
- bcrypt (hashage des mots de passe)
- jsonwebtoken (authentification JWT)
- cors, dotenv, express-validator

#### 1.2 Configurer les variables d'environnement

Créez un fichier `.env` dans le dossier `backend` :

```bash
# Sur Windows (PowerShell)
copy .env.example .env

# Sur Mac/Linux
cp .env.example .env
```

Éditez le fichier `.env` avec vos informations :

```env
# Database - Remplacez avec vos identifiants PostgreSQL
DATABASE_URL="postgresql://votre_user:votre_password@localhost:5432/paracare"

# JWT Configuration - Changez ce secret en production
JWT_SECRET="votre_secret_jwt_ultra_securise_a_changer"
JWT_EXPIRES_IN="7d"

# Server Configuration
PORT=5000
NODE_ENV="development"

# CORS
FRONTEND_URL="http://localhost:5173"
```

#### 1.3 Créer la base de données PostgreSQL

Ouvrez PostgreSQL et créez la base de données :

```sql
CREATE DATABASE paracare;
```

Ou via la ligne de commande :

```bash
createdb paracare
```

#### 1.4 Initialiser Prisma et créer les tables

```bash
# Générer le client Prisma
npx prisma generate

# Créer les migrations et tables
npx prisma migrate dev --name init
```

Cette commande va :
- Créer les tables `professionals`, `patients`, `appointments`
- Générer le client Prisma pour interagir avec la BDD

#### 1.5 Vérifier la base de données (optionnel)

Ouvrez Prisma Studio pour visualiser vos tables :

```bash
npx prisma studio
```

Cela ouvre une interface web sur `http://localhost:5555`

#### 1.6 Démarrer le serveur backend

```bash
npm run dev
```

Vous devriez voir :
```
🚀 Server is running on http://localhost:5000
📊 Environment: development
🔗 Health check: http://localhost:5000/health
```

Testez l'API en ouvrant dans votre navigateur :
- http://localhost:5000/health
- http://localhost:5000/api

---

### 🎨 Étape 2 : Installation du Frontend

#### 2.1 Installer les dépendances

Ouvrez un **nouveau terminal** dans le dossier `frontend` :

```bash
cd frontend
npm install
```

Cela installera :
- React.js (framework UI)
- React Router (navigation)
- Tailwind CSS (styling)
- FullCalendar (calendrier)
- Lucide React (icônes)
- Axios (requêtes HTTP)
- date-fns (manipulation de dates)

#### 2.2 Configurer les variables d'environnement

Créez un fichier `.env` dans le dossier `frontend` :

```bash
# Sur Windows (PowerShell)
copy .env.example .env

# Sur Mac/Linux
cp .env.example .env
```

Le contenu devrait être :

```env
VITE_API_URL=http://localhost:5000/api
```

#### 2.3 Démarrer le serveur frontend

```bash
npm run dev
```

Vous devriez voir :
```
  VITE v6.0.1  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

#### 2.4 Tester l'application

Ouvrez votre navigateur sur **http://localhost:5173**

Vous devriez voir une page d'accueil avec :
- Le logo ParaCare
- "Installation réussie !"
- Un bouton "Commencer"

---

## ✅ Vérification de l'Installation

### Backend (Port 5000)
- ✅ `http://localhost:5000/health` → Doit retourner `{"status": "ok"}`
- ✅ `http://localhost:5000/api` → Doit lister les endpoints

### Frontend (Port 5173)
- ✅ `http://localhost:5173` → Doit afficher la page d'accueil

### Base de données
- ✅ Ouvrir `npx prisma studio` dans le dossier backend
- ✅ Vous devriez voir les tables : `professionals`, `patients`, `appointments`

---

## 🎯 Prochaines Étapes

L'infrastructure de base est maintenant en place ! 

**Étape 2 : Authentification** (à venir)
- Inscription et connexion
- Gestion des tokens JWT
- Protection des routes
- Modification du profil

---

## 🐛 Résolution de Problèmes

### Erreur : "Port 5000 already in use"
```bash
# Trouvez le processus utilisant le port
netstat -ano | findstr :5000

# Tuez le processus (remplacez PID par le numéro trouvé)
taskkill /PID <PID> /F
```

### Erreur : "Cannot connect to PostgreSQL"
- Vérifiez que PostgreSQL est démarré
- Vérifiez vos identifiants dans `DATABASE_URL`
- Testez la connexion : `psql -U votre_user -d paracare`

### Erreur : "Prisma Client not generated"
```bash
cd backend
npx prisma generate
```

### Erreur : "Module not found"
```bash
# Réinstallez les dépendances
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 Support

Si vous rencontrez des problèmes, vérifiez :
1. Les versions de Node.js et PostgreSQL
2. Les variables d'environnement dans `.env`
3. Que les deux serveurs (backend et frontend) sont démarrés
4. Les logs dans les terminaux

---

## 🎉 Félicitations !

Vous avez terminé l'étape 1 : **Architecture et Initialisation** ✅

Le projet est maintenant prêt pour l'implémentation des fonctionnalités !
