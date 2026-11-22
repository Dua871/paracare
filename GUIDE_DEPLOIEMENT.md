# 🚀 Guide de Déploiement - ParaCare

## Vue d'Ensemble

Ce guide vous accompagne pour déployer ParaCare en production.

---

## ⚠️ Avant de Déployer

### Prototype Render (données fictives uniquement)

Le fichier `render.yaml` configure un service web et une base PostgreSQL de
démonstration dans la région de Francfort. Le frontend et l'API partagent la
même origine. Le déploiement compile les deux applications, applique les
migrations puis démarre l'API.

1. Publier le dépôt sur GitHub sans fichier `.env` ni sauvegarde.
2. Dans Render, créer un Blueprint à partir du dépôt et vérifier les ressources
   proposées avant de confirmer.
3. Fournir un mot de passe de démonstration long lorsque Render le demande.
   Le navigateur le demandera avant d'afficher l'application.
4. Tester avec des données entièrement fictives.

Les ressources gratuites Render sont destinées aux essais : le service peut
s'endormir après inactivité et la base gratuite expire après 30 jours. Ce
prototype n'est pas pour la production et ne doit jamais recevoir de données
réelles de patients. Render héberge ce prototype à Francfort, pas en Tunisie ;
vérifier les règles de transfert de données avant tout usage réel.

### Sauvegardes PostgreSQL

Le backend fournit une sauvegarde au format personnalisé PostgreSQL :

```bash
cd backend
npm run backup:db
```

Le fichier est créé dans `backend/backups/` et les sauvegardes plus anciennes que 30 jours sont supprimées par défaut. La durée peut être configurée avec `BACKUP_RETENTION_DAYS`.

Pour une restauration :

```bash
cd backend
CONFIRM_DATABASE_RESTORE=I_UNDERSTAND npm run restore:db -- /chemin/vers/paracare.dump
```

La restauration est destructive : prendre une sauvegarde récente avant toute restauration et tester la restauration sur une base séparée.

Pour les hébergements Windows/Linux, `PG_DUMP_PATH` et `PG_RESTORE_PATH` peuvent pointer explicitement vers les exécutables PostgreSQL.

### Checklist Pré-déploiement

- [ ] Toutes les fonctionnalités ont été testées
- [ ] Les variables d'environnement sont configurées
- [ ] La base de données est prête
- [ ] Le domaine est configuré (si applicable)
- [ ] Un système de backup est en place

---

## 🗄️ 1. Base de Données (PostgreSQL)

### Options Recommandées

#### Option A : Supabase (Gratuit pour commencer)
```
1. Créer un compte sur https://supabase.com
2. Créer un nouveau projet
3. Copier l'URL de connexion PostgreSQL
4. Utiliser cette URL dans DATABASE_URL
```

#### Option B : Neon (Gratuit)
```
1. Créer un compte sur https://neon.tech
2. Créer une base de données
3. Copier l'URL de connexion
```

#### Option C : Railway
```
1. Créer un compte sur https://railway.app
2. Créer un PostgreSQL database
3. Copier l'URL de connexion
```

### Configuration

```env
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
```

⚠️ **Important** : Ajouter `?sslmode=require` pour les connexions sécurisées

---

## 🖥️ 2. Backend (API)

### Options de Déploiement

#### Option A : Railway (Recommandé)

**Étapes** :
```bash
1. Installer Railway CLI
npm install -g @railway/cli

2. Se connecter
railway login

3. Initialiser le projet
cd backend
railway init

4. Déployer
railway up

5. Ajouter les variables d'environnement
railway variables set
```

**Variables à configurer** :
```
DATABASE_URL=postgresql://...
JWT_SECRET=votre_secret_securise
JWT_EXPIRES_IN=7d
NODE_ENV=production
FRONTEND_URL=https://votre-frontend.com
```

#### Option B : Render

**Étapes** :
```
1. Aller sur https://render.com
2. Créer un "New Web Service"
3. Connecter votre repo GitHub
4. Configurer :
   - Build Command: npm install && npx prisma generate
   - Start Command: npm start
5. Ajouter les variables d'environnement
```

#### Option C : Heroku

**Étapes** :
```bash
1. Installer Heroku CLI
npm install -g heroku

2. Se connecter
heroku login

3. Créer l'app
heroku create paracare-api

4. Ajouter PostgreSQL
heroku addons:create heroku-postgresql:mini

5. Déployer
git push heroku main

6. Migrer la BDD
heroku run npx prisma migrate deploy
```

### Configuration Backend

**package.json** (ajouter) :
```json
{
  "scripts": {
    "start": "node src/server.js",
    "build": "npx prisma generate"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

---

## 🎨 3. Frontend (React)

### Options de Déploiement

#### Option A : Vercel (Recommandé pour React)

**Étapes** :
```bash
1. Installer Vercel CLI
npm install -g vercel

2. Se connecter
vercel login

3. Déployer
cd frontend
vercel

4. Configurer la variable d'environnement
vercel env add VITE_API_URL
```

**Configuration vercel.json** :
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

#### Option B : Netlify

**Étapes** :
```
1. Aller sur https://netlify.com
2. "New site from Git"
3. Connecter votre repo
4. Configurer :
   - Build command: npm run build
   - Publish directory: dist
5. Ajouter la variable VITE_API_URL
```

**netlify.toml** :
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

#### Option C : GitHub Pages (Gratuit mais limité)

**Étapes** :
```bash
1. Installer gh-pages
npm install --save-dev gh-pages

2. package.json (ajouter)
{
  "homepage": "https://username.github.io/paracare",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}

3. Déployer
npm run deploy
```

### Configuration Frontend

**.env.production** :
```env
VITE_API_URL=https://votre-api.railway.app/api
```

---

## 🔐 4. Sécurité en Production

### Variables d'Environnement

**Backend** :
```env
DATABASE_URL=postgresql://...
JWT_SECRET=[Générer avec: openssl rand -hex 64]
JWT_EXPIRES_IN=7d
NODE_ENV=production
PORT=5000
HOST=0.0.0.0
TRUST_PROXY=1
```

`FRONTEND_URL` est facultatif si le frontend et l'API partagent la même origine.
Sinon, indiquez une ou plusieurs origines HTTPS exactes, séparées par des virgules.
`TRUST_PROXY` doit correspondre au nombre de reverse proxies de confiance devant
l'API ; ne le configurez que si l'hébergeur utilise un proxy.

Le backend refuse de démarrer en production si le secret JWT est absent ou fait
moins de 32 caractères. Les requêtes de connexion et d'inscription sont limitées
pour réduire les abus.

**Frontend** :
```env
VITE_API_URL=https://votre-backend.railway.app/api
```

### Générer un JWT Secret Sécurisé

```bash
# Méthode 1 : OpenSSL
openssl rand -hex 64

# Méthode 2 : Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### CORS en Production

Seules les origines listées dans `FRONTEND_URL` sont autorisées. Utilisez
l'origine HTTPS exacte du frontend ; les origines du réseau local ne sont pas
autorisées en mode production.

### HTTPS

⚠️ **Obligatoire en production** : 
- Vercel/Netlify/Railway fournissent HTTPS automatiquement
- Sinon, utiliser Let's Encrypt
- Terminer TLS sur l'hébergeur ou le reverse proxy et configurer `TRUST_PROXY`
  selon le nombre réel de proxies.

Le limiteur de connexions utilise un stockage mémoire. Avant de lancer plusieurs
instances backend, le remplacer par un stockage partagé afin que les limites
soient cohérentes entre instances.

---

## 📊 5. Base de Données en Production

### Migrations

```bash
# Depuis votre machine locale
DATABASE_URL="postgresql://..." npx prisma migrate deploy

# Ou sur le serveur
npx prisma migrate deploy
```

### Backup Automatique

**Option 1 : Supabase/Neon**
- Backup automatique inclus

**Option 2 : Script Cron**
```bash
#!/bin/bash
# backup-db.sh
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql
# Uploader vers un service de stockage
```

### Seed Initial (Optionnel)

```bash
# Pour ajouter des données de démonstration
npx prisma db seed
```

---

## 🧪 6. Tests Pré-production

### Test d'isolation des cabinets

Les tests d'intégration doivent utiliser une base distincte dont le nom contient
`test`. Ne configurez jamais `TEST_DATABASE_URL` avec une base contenant des
données réelles.

```powershell
# Créer au préalable une base dédiée, par exemple paracare_test,
# puis appliquer les migrations :
$env:DATABASE_URL = "postgresql://user:password@localhost:5432/paracare_test"
npx prisma migrate deploy

# Exécuter le test avec cette base explicitement désignée :
$env:TEST_DATABASE_URL = $env:DATABASE_URL
npm test
```

Le test crée deux comptes et des données fictives temporaires, vérifie les accès
croisés aux patients et rendez-vous, puis supprime les comptes de test.

### Checklist

- [ ] Inscription fonctionne
- [ ] Connexion fonctionne
- [ ] Création de patients fonctionne
- [ ] Création de RDV fonctionne
- [ ] Détection de chevauchements fonctionne
- [ ] Recherche fonctionne
- [ ] Filtres fonctionnent
- [ ] Suppression fonctionne
- [ ] Modification fonctionne
- [ ] Isolation des données fonctionne
- [ ] Déconnexion fonctionne
- [ ] HTTPS est actif
- [ ] CORS fonctionne

### Test de Charge (Optionnel)

```bash
# Avec Artillery
npm install -g artillery
artillery quick --count 10 --num 100 https://votre-api.com/health
```

---

## 📈 7. Monitoring (Optionnel)

### Options Gratuites

**Backend** :
- Railway : Logs intégrés
- Render : Logs intégrés
- Sentry : Suivi des erreurs

**Frontend** :
- Vercel Analytics
- Google Analytics
- Sentry

---

## 🔄 8. Workflow de Déploiement

### Développement → Production

```bash
# 1. Développer en local
git checkout develop
# ... faire des modifications ...

# 2. Tester
npm run dev

# 3. Commit
git add .
git commit -m "Feature: nouvelle fonctionnalité"

# 4. Merger sur main
git checkout main
git merge develop

# 5. Déployer
git push origin main
# Le déploiement automatique se déclenche
```

### CI/CD Automatique

**GitHub Actions** (exemple) :
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - run: vercel --prod
```

---

## 💰 9. Coûts Estimés

### Gratuit (0€/mois)
- Frontend : Vercel/Netlify
- Backend : Railway (500h gratuit)
- BDD : Supabase/Neon (500MB gratuit)

### Petit Cabinet (5-10€/mois)
- Frontend : Vercel Pro
- Backend : Railway Hobby
- BDD : Supabase Pro

### Gros Cabinet (20-50€/mois)
- Frontend : Vercel Team
- Backend : Railway Pro
- BDD : PostgreSQL dédié

---

## 🐛 10. Dépannage

### Erreur : Cannot connect to database

```bash
# Vérifier l'URL
echo $DATABASE_URL

# Tester la connexion
psql $DATABASE_URL

# Vérifier SSL
DATABASE_URL="...?sslmode=require"
```

### Erreur : CORS

```javascript
// Vérifier le FRONTEND_URL
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
```

### Erreur : Token invalide

```bash
# Vérifier que JWT_SECRET est identique partout
echo $JWT_SECRET
```

---

## 📋 11. Checklist Finale

### Backend
- [ ] Déployé sur Railway/Render/Heroku
- [ ] Variables d'environnement configurées
- [ ] Base de données PostgreSQL connectée
- [ ] Migrations appliquées
- [ ] HTTPS activé
- [ ] Logs accessibles

### Frontend
- [ ] Déployé sur Vercel/Netlify
- [ ] VITE_API_URL configuré
- [ ] HTTPS activé
- [ ] Domaine personnalisé (optionnel)

### Sécurité
- [ ] JWT_SECRET sécurisé (64+ caractères)
- [ ] Pas de données sensibles dans le code
- [ ] CORS configuré correctement
- [ ] HTTPS obligatoire

### Tests
- [ ] Toutes les fonctionnalités testées
- [ ] Test sur mobile
- [ ] Test sur différents navigateurs

---

## 🎉 12. Post-Déploiement

### Communiquer l'URL

Partager avec vos utilisateurs :
```
Frontend : https://paracare.vercel.app
```

### Documenter

- Noter les URLs de production
- Documenter les accès
- Garder les credentials en sécurité

### Monitorer

- Vérifier les logs régulièrement
- Surveiller les erreurs
- Vérifier les performances

---

## 📞 Support Déploiement

### Ressources

- **Vercel** : https://vercel.com/docs
- **Railway** : https://docs.railway.app
- **Supabase** : https://supabase.com/docs
- **Prisma** : https://www.prisma.io/docs

---

## 🚀 Prêt pour le Déploiement !

Suivez ce guide étape par étape et votre application sera en production en moins d'une heure !

**Bonne chance ! 🎉**
