# ⚡ Démarrage Rapide - ParaCare

Guide ultra-rapide pour lancer le projet en 5 minutes.

---

## 🎯 Prérequis

- ✅ Node.js (v18+)
- ✅ PostgreSQL (v14+)
- ✅ Un éditeur de code (VS Code recommandé)

---

## 🚀 Installation en 5 Minutes

### 1️⃣ Backend (2 minutes)

```bash
# Se placer dans le dossier backend
cd backend

# Installer les dépendances
npm install

# Créer le fichier .env
copy .env.example .env
# Éditer .env avec vos identifiants PostgreSQL

# Créer la base de données PostgreSQL
createdb paracare

# Initialiser Prisma et créer les tables
npx prisma generate
npx prisma migrate dev --name init

# Démarrer le serveur
npm run dev
```

✅ **Backend lancé sur http://localhost:5000**

---

### 2️⃣ Frontend (2 minutes)

**Ouvrir un NOUVEAU terminal**

```bash
# Se placer dans le dossier frontend
cd frontend

# Installer les dépendances
npm install

# Créer le fichier .env
copy .env.example .env

# Démarrer l'application
npm run dev
```

✅ **Frontend lancé sur http://localhost:5173**

---

### 3️⃣ Vérification (1 minute)

Ouvrir dans le navigateur :

1. **Backend** : http://localhost:5000/health
   - Doit afficher : `{"status": "ok"}`

2. **Frontend** : http://localhost:5173
   - Doit afficher la page d'accueil ParaCare

3. **Base de données** (optionnel) :
   ```bash
   cd backend
   npx prisma studio
   ```
   - Ouvre http://localhost:5555

---

## 📁 Structure du Projet

```
paracare/
├── backend/          → API Node.js + Express + Prisma
│   ├── src/          → Code source
│   ├── prisma/       → Schéma BDD
│   └── .env          → Variables d'environnement
│
├── frontend/         → Application React + Tailwind
│   ├── src/          → Code source
│   └── .env          → Variables d'environnement
│
└── Documentation/    → README, guides, etc.
```

---

## 🔧 Configuration

### Backend `.env`

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/paracare"
JWT_SECRET="votre_secret_ultra_securise"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:5173"
```

### Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🛠️ Commandes Essentielles

### Démarrer les serveurs

```bash
# Terminal 1 : Backend
cd backend && npm run dev

# Terminal 2 : Frontend
cd frontend && npm run dev
```

### Prisma (Base de données)

```bash
cd backend

# Voir les données
npx prisma studio

# Réinitialiser la BDD
npx prisma migrate reset

# Créer une migration
npx prisma migrate dev --name nom_migration
```

---

## 🐛 Problèmes Courants

### Erreur : "Port already in use"

```bash
# Trouver et tuer le processus
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Erreur : "Cannot connect to database"

1. Vérifier que PostgreSQL est démarré
2. Vérifier le `DATABASE_URL` dans `.env`
3. Créer la base si elle n'existe pas : `createdb paracare`

### Erreur : "Module not found"

```bash
# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Documentation

| Fichier | Description |
|---------|-------------|
| `README.md` | Vue d'ensemble du projet |
| `INSTALLATION.md` | Guide d'installation détaillé |
| `ARCHITECTURE.md` | Architecture technique complète |
| `ROADMAP.md` | Plan de développement |
| `COMMANDES.md` | Toutes les commandes utiles |
| `ETAPE_1_COMPLETE.md` | Résumé de l'étape 1 |

---

## 🎯 État Actuel

✅ **Étape 1 : Architecture et Initialisation** (TERMINÉE)

### Ce qui fonctionne :
- ✅ Backend Express + Prisma
- ✅ Frontend React + Tailwind
- ✅ Base de données PostgreSQL (3 tables)
- ✅ Configuration de sécurité de base

### Prochaine étape :
- 🔄 **Étape 2 : Authentification** (inscription, connexion, JWT)

---

## 🚀 Lancer le Projet Maintenant

```bash
# Ouvrir 2 terminaux

# Terminal 1
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev

# Terminal 2
cd frontend
npm install
npm run dev
```

---

## 🎉 C'est Prêt !

- 🌐 **Frontend** : http://localhost:5173
- 🔌 **Backend** : http://localhost:5000
- 📊 **Prisma Studio** : http://localhost:5555

---

**Questions ?** → Consultez `INSTALLATION.md` pour plus de détails.

**Prêt pour la suite ?** → Consultez `ROADMAP.md` pour voir les prochaines étapes.
