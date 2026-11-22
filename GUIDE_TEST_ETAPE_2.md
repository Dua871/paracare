# 🧪 Guide de Test - Étape 2 : Authentification

## ⚡ Test Rapide (5 minutes)

### Prérequis
- ✅ Backend démarré sur http://localhost:5000
- ✅ Frontend démarré sur http://localhost:5173
- ✅ PostgreSQL actif avec la base `paracare`

---

## 🎬 Scénario de Test Complet

### Test 1 : Inscription d'un Nouveau Professionnel

**Étapes :**
1. Ouvrir http://localhost:5173
2. Cliquer sur **"S'inscrire"**
3. Remplir le formulaire :
   ```
   Nom complet : Dr. Jean Dupont
   Email : jean.dupont@test.com
   Téléphone : 0612345678
   Spécialité : Kinésithérapeute
   Mot de passe : test1234
   Confirmer : test1234
   ```
4. Cliquer sur **"S'inscrire"**

**✅ Résultat attendu :**
- Redirection automatique vers `/dashboard`
- Message : "Bienvenue, Dr. Jean Dupont ! 👋"
- Affichage des informations du profil
- Bouton "Déconnexion" visible

**❌ Si échec :**
- Vérifier que le backend est démarré
- Vérifier la console navigateur (F12)
- Vérifier les logs backend dans le terminal

---

### Test 2 : Validation du Formulaire

**Étapes :**
1. Sur la page d'inscription
2. Remplir avec un mot de passe court :
   ```
   Mot de passe : test
   ```
3. Cliquer sur **"S'inscrire"**

**✅ Résultat attendu :**
- Message d'erreur rouge
- "Le mot de passe doit contenir au moins 8 caractères"
- Pas de redirection

---

### Test 3 : Email en Doublon

**Étapes :**
1. Essayer de s'inscrire avec le même email :
   ```
   Email : jean.dupont@test.com
   ```

**✅ Résultat attendu :**
- Message d'erreur : "Cet email est déjà utilisé"

---

### Test 4 : Déconnexion

**Étapes :**
1. Dans le dashboard
2. Cliquer sur **"Déconnexion"**

**✅ Résultat attendu :**
- Redirection vers `/login`
- Plus de données utilisateur affichées

---

### Test 5 : Connexion

**Étapes :**
1. Sur la page de connexion
2. Se connecter avec :
   ```
   Email : jean.dupont@test.com
   Mot de passe : test1234
   ```
3. Cliquer sur **"Se connecter"**

**✅ Résultat attendu :**
- Redirection vers `/dashboard`
- Affichage du profil complet

---

### Test 6 : Connexion avec Mauvais Mot de Passe

**Étapes :**
1. Essayer de se connecter avec :
   ```
   Email : jean.dupont@test.com
   Mot de passe : mauvais_mot_de_passe
   ```

**✅ Résultat attendu :**
- Message d'erreur : "Email ou mot de passe incorrect"
- Pas de redirection

---

### Test 7 : Protection des Routes

**Étapes :**
1. Se déconnecter
2. Dans la barre d'adresse, taper manuellement :
   ```
   http://localhost:5173/dashboard
   ```

**✅ Résultat attendu :**
- Redirection automatique vers `/login`
- Message : Vous devez être connecté

---

### Test 8 : Persistance de la Session

**Étapes :**
1. Se connecter
2. Rafraîchir la page (F5)

**✅ Résultat attendu :**
- Vous restez connecté
- Dashboard toujours affiché
- Profil toujours visible

---

### Test 9 : Vérifier la Base de Données

**Étapes :**
```bash
cd backend
npx prisma studio
```

**✅ Vérifier :**
1. Table `professionals` contient vos utilisateurs
2. Le champ `passwordHash` est un hash (pas le mot de passe en clair)
3. L'email est stocké en minuscules
4. Les champs `createdAt` et `updatedAt` sont remplis

---

## 🔍 Test API avec cURL

### Test 1 : Inscription via API

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Dr. Marie Martin",
    "email": "marie.martin@test.com",
    "password": "secure123",
    "phone": "0698765432",
    "specialty": "Orthophoniste"
  }'
```

**✅ Résultat attendu :**
```json
{
  "success": true,
  "message": "Inscription réussie",
  "data": {
    "user": {
      "id": "uuid",
      "fullName": "Dr. Marie Martin",
      "email": "marie.martin@test.com",
      ...
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Test 2 : Connexion via API

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "marie.martin@test.com",
    "password": "secure123"
  }'
```

**✅ Résultat attendu :**
```json
{
  "success": true,
  "message": "Connexion réussie",
  "data": {
    "user": { ... },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**💡 Copier le token retourné !**

---

### Test 3 : Récupérer le Profil (avec token)

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```

**✅ Résultat attendu :**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "fullName": "Dr. Marie Martin",
      "email": "marie.martin@test.com",
      ...
    }
  }
}
```

---

### Test 4 : Tentative sans Token

```bash
curl -X GET http://localhost:5000/api/auth/me
```

**✅ Résultat attendu :**
```json
{
  "success": false,
  "message": "Token d'authentification manquant",
  "error": "UNAUTHORIZED"
}
```

---

## 📱 Test Responsive

### Desktop (>1024px)
- Formulaire d'inscription sur 2 colonnes ✅
- Dashboard avec cartes alignées ✅

### Tablet (768px - 1024px)
- Formulaire adapté ✅
- Navigation simplifiée ✅

### Mobile (<768px)
- Formulaire sur 1 colonne ✅
- Cartes empilées verticalement ✅

---

## 🎨 Test Visual

### Pages à Vérifier
- **Login** : Dégradé bleu, centré, icône login
- **Register** : Formulaire propre, 2 colonnes
- **Dashboard** : Header avec profil, cartes statistiques

### Éléments de Design
- ✅ Couleurs : Bleu primaire cohérent
- ✅ Coins arrondis sur les cartes
- ✅ Ombres subtiles
- ✅ Icônes Lucide React
- ✅ Feedback visuel (hover, focus)

---

## 🔐 Test de Sécurité

### Test 1 : Mot de Passe Haché
```bash
cd backend
npx prisma studio
```
- Ouvrir table `professionals`
- Le `passwordHash` doit ressembler à : `$2b$10$...`
- ❌ Si vous voyez le mot de passe en clair → PROBLÈME

### Test 2 : Token JWT Valide
1. Se connecter
2. Ouvrir DevTools (F12) → Application → Local Storage
3. Vérifier la présence de `token`
4. Copier le token
5. Aller sur https://jwt.io
6. Coller le token
7. ✅ Doit décoder : `{ userId, email, iat, exp }`

### Test 3 : Session Expirée
1. Dans DevTools → Local Storage
2. Modifier manuellement le token (ajouter "xxx" à la fin)
3. Rafraîchir la page
4. ✅ Redirection automatique vers `/login`

---

## ✅ Checklist Finale

### Backend
- [ ] POST `/api/auth/register` fonctionne
- [ ] POST `/api/auth/login` retourne un token
- [ ] GET `/api/auth/me` nécessite un token
- [ ] Validation des données active
- [ ] Mots de passe hashés en BDD
- [ ] Pas d'email en doublon accepté

### Frontend
- [ ] Page inscription accessible
- [ ] Page connexion accessible
- [ ] Dashboard protégé (redirection si non connecté)
- [ ] Déconnexion fonctionne
- [ ] Session persistante (après F5)
- [ ] Messages d'erreur affichés
- [ ] Design responsive
- [ ] Icônes visibles

### Sécurité
- [ ] Token JWT généré
- [ ] Token stocké dans localStorage
- [ ] Token envoyé dans les requêtes
- [ ] Déconnexion si token invalide
- [ ] Mot de passe jamais visible en clair

---

## 🐛 Debugging

### Problème : "Cannot connect to server"
```bash
# Vérifier que le backend est démarré
curl http://localhost:5000/health

# Si erreur, redémarrer le backend
cd backend
npm run dev
```

### Problème : "Cors error"
```bash
# Vérifier le fichier backend/.env
FRONTEND_URL="http://localhost:5173"

# Redémarrer le backend après modification
```

### Problème : "Token expired"
```bash
# Vider le localStorage
# DevTools (F12) → Console
localStorage.clear()
# Puis rafraîchir la page
```

---

## 🎉 Si Tous les Tests Passent

**Félicitations ! L'étape 2 est validée ✅**

Vous pouvez passer à l'**Étape 3 : Gestion des Patients** 🚀

---

## 📸 Screenshots Attendus

### Page de Connexion
- Fond dégradé bleu
- Carte blanche centrée
- Icône de connexion
- 2 champs (email, password)
- Bouton bleu "Se connecter"
- Lien vers inscription

### Dashboard
- Header blanc avec profil en haut à droite
- Message de bienvenue avec icône
- 3 cartes de statistiques
- Section informations du profil
- Liste des prochaines étapes

---

**Temps estimé pour tous les tests** : 10-15 minutes

**Prêt à tester ?** Suivez les étapes dans l'ordre ! ✅
