# 🚀 Commandes Rapides - ParaCare

Ce fichier regroupe toutes les commandes utiles pour le développement de ParaCare.

---

## 📦 Installation Initiale

### Backend
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
```

### Frontend
```bash
cd frontend
npm install
```

---

## 🏃 Démarrage des Serveurs

### Backend (Port 5000)
```bash
cd backend
npm run dev
```

### Frontend (Port 5173)
```bash
cd frontend
npm run dev
```

### Les Deux en Même Temps (si vous avez `concurrently`)
```bash
# À la racine du projet
npm run dev
```

---

## 🗄️ Base de Données (Prisma)

### Créer une migration
```bash
cd backend
npx prisma migrate dev --name nom_de_la_migration
```

### Appliquer les migrations
```bash
npx prisma migrate deploy
```

### Régénérer le client Prisma
```bash
npx prisma generate
```

### Ouvrir Prisma Studio (Interface BDD)
```bash
npx prisma studio
# Ouvre sur http://localhost:5555
```

### Réinitialiser la base de données
```bash
npx prisma migrate reset
# ⚠️ ATTENTION : Supprime toutes les données !
```

### Voir le statut des migrations
```bash
npx prisma migrate status
```

### Créer un seed (données de test)
```bash
npx prisma db seed
```

---

## 🔍 Tests et Vérifications

### Vérifier le backend
```bash
# Dans le navigateur ou via curl
curl http://localhost:5000/health
curl http://localhost:5000/api
```

### Vérifier le frontend
```bash
# Ouvrir dans le navigateur
http://localhost:5173
```

---

## 🏗️ Build de Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

---

## 🧹 Nettoyage

### Supprimer node_modules et réinstaller
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Nettoyer le build frontend
```bash
cd frontend
rm -rf dist
```

---

## 📝 Git

### Initialiser le repository
```bash
git init
git add .
git commit -m "Initial commit - ParaCare MVP"
```

### Créer un .gitignore (déjà créé)
```bash
# Vérifier que .env est ignoré
cat .gitignore
```

---

## 🐛 Debugging

### Voir les logs Prisma
```bash
# Dans backend/.env, ajouter :
DEBUG="prisma:*"
```

### Voir les requêtes SQL
```bash
# Dans prisma/schema.prisma, modifier :
generator client {
  provider = "prisma-client-js"
  log      = ["query", "info", "warn", "error"]
}
```

---

## 🔐 Sécurité

### Générer un secret JWT sécurisé
```bash
# Avec Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Ou avec OpenSSL
openssl rand -hex 64
```

### Hasher un mot de passe (test)
```bash
node -e "const bcrypt = require('bcrypt'); bcrypt.hash('test123', 10).then(console.log)"
```

---

## 📊 Monitoring

### Voir les processus Node.js
```bash
# Trouver les processus Node
netstat -ano | findstr :5000
netstat -ano | findstr :5173

# Tuer un processus (Windows)
taskkill /PID <PID> /F
```

---

## 🧪 Tests (À venir)

### Lancer les tests backend
```bash
cd backend
npm test
```

### Lancer les tests frontend
```bash
cd frontend
npm test
```

---

## 📦 Scripts NPM Personnalisés

### Backend (`backend/package.json`)
```json
{
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev",
    "prisma:studio": "prisma studio",
    "prisma:seed": "node prisma/seed.js"
  }
}
```

### Frontend (`frontend/package.json`)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint ."
  }
}
```

---

## 🌐 URLs Importantes

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:5173 | Application React |
| Backend API | http://localhost:5000/api | API REST |
| Health Check | http://localhost:5000/health | Statut du serveur |
| Prisma Studio | http://localhost:5555 | Interface BDD |
| PostgreSQL | localhost:5432 | Base de données |

---

## 🔄 Workflow de Développement

1. **Démarrer les serveurs**
   ```bash
   # Terminal 1
   cd backend && npm run dev
   
   # Terminal 2
   cd frontend && npm run dev
   ```

2. **Modifier le code**
   - Les changements sont automatiquement rechargés (hot reload)

3. **Tester les changements**
   - Backend : http://localhost:5000
   - Frontend : http://localhost:5173

4. **Commit les changements**
   ```bash
   git add .
   git commit -m "Description des changements"
   ```

---

## 🚨 Commandes d'Urgence

### Arrêter tous les processus Node
```bash
# Windows
taskkill /F /IM node.exe

# Mac/Linux
pkill -f node
```

### Réinitialiser complètement le projet
```bash
# ⚠️ ATTENTION : Supprime tout et recommence !

# Backend
cd backend
rm -rf node_modules package-lock.json
npx prisma migrate reset --force
npm install
npx prisma generate
npx prisma migrate dev

# Frontend
cd frontend
rm -rf node_modules package-lock.json dist
npm install
```

---

## 📱 Commandes Utiles PostgreSQL

### Se connecter à la base
```bash
psql -U postgres -d paracare
```

### Créer la base de données
```bash
createdb paracare
```

### Supprimer la base de données
```bash
dropdb paracare
```

### Voir les tables
```sql
\dt
```

### Voir les données d'une table
```sql
SELECT * FROM professionals;
SELECT * FROM patients;
SELECT * FROM appointments;
```

---

## 🎯 Raccourcis VS Code (Recommandés)

- `Ctrl + ù` : Ouvrir le terminal
- `Ctrl + Shift + ù` : Nouveau terminal
- `Ctrl + P` : Recherche rapide de fichiers
- `Ctrl + Shift + P` : Palette de commandes
- `Ctrl + B` : Toggle sidebar

---

## 📚 Documentation des Commandes

- [NPM Scripts](https://docs.npmjs.com/cli/v10/using-npm/scripts)
- [Prisma CLI](https://www.prisma.io/docs/reference/api-reference/command-reference)
- [Vite CLI](https://vitejs.dev/guide/cli.html)
- [PostgreSQL Commands](https://www.postgresql.org/docs/current/app-psql.html)

---

**Mis à jour** : Étape 1 (Architecture et Initialisation)
