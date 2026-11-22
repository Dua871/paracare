# Installation réseau local - ParaCare

Cette configuration permet à plusieurs ordinateurs du même cabinet d’utiliser une
installation ParaCare. Les données restent sur le serveur PostgreSQL du cabinet.

## Serveur du cabinet

1. Installer Node.js 18+ et PostgreSQL.
2. Copier le dossier ParaCare sur un ordinateur Windows serveur.
3. Configurer `backend/.env` :

```env
DATABASE_URL="postgresql://postgres:MOT_DE_PASSE@localhost:5432/paracare"
JWT_SECRET="SECRET_LONG_ET_UNIQUE"
JWT_EXPIRES_IN="7d"
PORT=5000
HOST=0.0.0.0
NODE_ENV="production"
FRONTEND_URL="http://ADRESSE_LAN_DU_SERVEUR:5173"
```

4. Dans `backend` :

```powershell
npm install
npx prisma migrate deploy
npx prisma generate
npm run start:lan
```

Le script compile React puis démarre Express. Pour obtenir l’adresse IPv4 du
serveur :

```powershell
ipconfig
```

Sur les autres postes, ouvrir :

```text
http://ADRESSE_IPV4_DU_SERVEUR:5000
```

## Pare-feu Windows

Autoriser les connexions entrantes TCP sur les ports `5000` et PostgreSQL
`5432` uniquement si les postes doivent accéder directement à PostgreSQL.
Ils ne doivent normalement pas accéder directement à PostgreSQL : seuls le
serveur backend et le logiciel doivent pouvoir se connecter à la base.

Pour simplifier, autoriser uniquement le port `5000` depuis les postes du réseau.

## Sécurité réseau

- Utiliser une adresse LAN privée réservée aux membres du cabinet.
- Ne pas publier les ports sur Internet.
- Désactiver la création de comptes si chaque professionnel est créé par
  l’administrateur.
- Exécuter PostgreSQL avec un utilisateur dédié, jamais avec `postgres`.
- Configurer les sauvegardes automatiques et les tester régulièrement.
- Activer le pare-feu Windows sur les profils public, privé et domaine selon
  les politiques du cabinet.

## Mise à jour

1. Arrêter l’application.
2. Sauvegarder la base :

```powershell
npm run backup:db
```

3. Mettre à jour les fichiers.
4. Exécuter les migrations :

```powershell
npx prisma migrate deploy
```

5. Relancer :

```powershell
npm run start:lan
```
