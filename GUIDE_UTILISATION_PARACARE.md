# 📖 Guide d'Utilisation - ParaCare

## Bienvenue dans ParaCare ! 👋

Ce guide vous explique comment utiliser votre nouveau logiciel de gestion de cabinet paramédical.

---

## 🚀 Démarrage Rapide

### Première Utilisation

1. **Ouvrir l'application** : http://localhost:5173
2. **S'inscrire** : Créer votre compte professionnel
3. **Se connecter** : Accéder à votre espace

---

## 📝 1. Inscription

### Informations Requises

- **Nom complet** : Dr. Jean Dupont
- **Email** : votre@email.com
- **Téléphone** : 06 12 34 56 78
- **Spécialité** : Kinésithérapeute, Orthophoniste, etc.
- **Mot de passe** : Minimum 8 caractères (lettre + chiffre)

### Conseils

✅ Utilisez un email professionnel
✅ Choisissez un mot de passe fort
✅ Notez vos identifiants en lieu sûr

---

## 🏠 2. Dashboard (Page d'Accueil)

### Vue d'Ensemble

Le dashboard vous donne un aperçu rapide de votre activité :

- **Patients** : Nombre total de patients
- **Rendez-vous** : Nombre total de RDV
- **Aujourd'hui** : RDV du jour

### Navigation

- Cliquez sur **"Patients"** pour gérer vos patients
- Cliquez sur **"Aujourd'hui"** pour voir vos rendez-vous
- Utilisez le bouton **"Déconnexion"** en haut à droite

---

## 👥 3. Gestion des Patients

### Créer un Patient

1. Aller sur **"Mes Patients"**
2. Cliquer sur **"Nouveau Patient"**
3. Remplir le formulaire :
   - Prénom ✅ (obligatoire)
   - Nom ✅ (obligatoire)
   - Téléphone ✅ (obligatoire)
   - Email (optionnel)
   - Date de naissance (optionnel)
4. Cliquer sur **"Créer"**

### Rechercher un Patient

- Utiliser la barre de recherche en haut
- Taper : nom, prénom, téléphone ou email
- Les résultats se filtrent en temps réel

### Modifier un Patient

1. Cliquer sur l'icône **crayon vert** ✎
2. Modifier les informations
3. Cliquer sur **"Mettre à jour"**

### Voir les Détails

1. Cliquer sur l'icône **œil bleu** 👁️
2. Voir toutes les informations
3. Voir l'historique des rendez-vous

### Supprimer un Patient

1. Cliquer sur l'icône **poubelle rouge** 🗑️
2. Confirmer la suppression
3. ⚠️ **Attention** : Impossible si le patient a des rendez-vous

---

## 📅 4. Gestion des Rendez-vous

### Créer un Rendez-vous

1. Aller sur **"Mes Rendez-vous"**
2. Cliquer sur **"Nouveau Rendez-vous"**
3. Remplir le formulaire :
   - **Patient** ✅ : Sélectionner dans la liste
   - **Date et heure** ✅ : Ex: 25/12/2024 à 10:00
   - **Durée** ✅ : 15, 30, 45, 60 min...
   - **Statut** : Prévu (par défaut)
   - **Note** : Optionnel
4. Cliquer sur **"Créer"**

### Statuts des Rendez-vous

| Statut | Badge | Signification |
|--------|-------|---------------|
| Prévu | 🔵 Bleu | RDV programmé |
| Terminé | 🟢 Vert | RDV effectué |
| Annulé | 🔴 Rouge | RDV annulé |
| Absent | 🟡 Jaune | Patient absent |

### Actions Rapides

Sur chaque carte de rendez-vous :

- **✎ Crayon bleu** : Modifier le RDV
- **✓ Coche verte** : Marquer comme terminé
- **✕ Croix orange** : Annuler le RDV
- **🗑️ Poubelle rouge** : Supprimer définitivement

### Filtrer les Rendez-vous

- Utiliser le menu déroulant **"Filtrer par"**
- Choisir : Tous / Prévu / Terminé / Annulé / Absent
- La liste se met à jour automatiquement

### Détection de Conflits

⚠️ **ParaCare empêche les chevauchements** :

- Si vous essayez de créer un RDV qui chevauche un autre
- Un message d'erreur s'affiche
- Choisissez un autre créneau

**Exemple** :
- RDV 1 : 10h00 → 11h00 (60 min)
- RDV 2 : 10h30 → 11h00 (30 min) ❌ **REFUSÉ**

---

## 💡 Cas d'Usage Typiques

### Scénario 1 : Nouveau Patient

1. **Créer le patient**
   - Aller sur "Patients"
   - Ajouter ses informations
   
2. **Planifier un RDV**
   - Aller sur "Rendez-vous"
   - Créer le premier RDV
   - Sélectionner le patient
   
3. **Après la séance**
   - Marquer le RDV comme "Terminé"
   - Planifier le prochain RDV

### Scénario 2 : Annulation

1. **Patient annule**
   - Aller sur "Rendez-vous"
   - Trouver le RDV
   - Cliquer sur ✕ (annuler)
   
2. **Reprogrammer**
   - Créer un nouveau RDV
   - Choisir une nouvelle date

### Scénario 3 : Patient Absent

1. **Patient ne vient pas**
   - Modifier le RDV
   - Changer le statut : "Absent"
   
2. **Relancer le patient**
   - Voir ses coordonnées
   - Le rappeler

### Scénario 4 : Recherche Rapide

1. **Trouver un patient**
   - Aller sur "Patients"
   - Taper son nom dans la recherche
   
2. **Voir son historique**
   - Cliquer sur l'œil
   - Consulter ses RDV passés

---

## 🔐 Sécurité et Confidentialité

### Vos Données

✅ **Isolées** : Vous ne voyez que VOS patients et RDV
✅ **Sécurisées** : Mots de passe hashés
✅ **Privées** : Aucun autre professionnel n'y a accès

### Bonnes Pratiques

- Déconnectez-vous après chaque session
- Ne partagez jamais votre mot de passe
- Utilisez un mot de passe fort et unique
- Changez régulièrement votre mot de passe

---

## ⚙️ Paramètres

### Modifier Votre Profil

1. Cliquer sur votre nom en haut à droite
2. Modifier vos informations
3. Sauvegarder

### Changer Votre Mot de Passe

1. Aller dans les paramètres
2. Section "Mot de passe"
3. Entrer l'ancien et le nouveau
4. Confirmer

---

## 🐛 Problèmes Courants

### Je ne peux pas créer de RDV

**Cause** : Pas de patient créé
**Solution** : Créer d'abord un patient

### Message "Chevauchement"

**Cause** : Un RDV existe déjà à cette heure
**Solution** : Choisir un autre créneau ou modifier l'existant

### Je ne peux pas supprimer un patient

**Cause** : Le patient a des rendez-vous
**Solution** : Supprimer d'abord ses rendez-vous

### Mes données ont disparu

**Cause** : Vous vous êtes connecté avec un autre compte
**Solution** : Vérifier que vous utilisez le bon email

---

## 📊 Statistiques

### Indicateurs Disponibles

- **Nombre total de patients**
- **Nombre total de rendez-vous**
- **Rendez-vous du jour**
- **Rendez-vous à venir**
- **Rendez-vous annulés**

---

## 💼 Conseils Professionnels

### Organisation

1. **Créer tous vos patients d'abord**
   - Prenez 30 minutes pour les ajouter
   - Remplissez toutes les informations

2. **Planifier vos RDV à l'avance**
   - Bloquez vos créneaux récurrents
   - Prévoyez des pauses

3. **Mettre à jour les statuts**
   - En fin de journée
   - Marquez les RDV terminés

### Efficacité

- **Utilisez la recherche** : Plus rapide que de scroller
- **Notez les absences** : Pour suivre l'assiduité
- **Ajoutez des notes** : Pour vous rappeler des détails

---

## 📱 Responsive Design

### Sur Ordinateur
- Grille en 3 colonnes
- Toutes les fonctionnalités accessibles

### Sur Tablette
- Grille en 2 colonnes
- Navigation simplifiée

### Sur Mobile
- Grille en 1 colonne
- Interface tactile optimisée

---

## 🆘 Support

### Besoin d'Aide ?

1. **Consultez ce guide**
2. **Vérifiez la documentation** :
   - INSTALLATION.md
   - ETAPE_X_COMPLETE.md
3. **Testez avec des données fictives** d'abord

### Données de Test

**Patient** :
- Prénom : Jean
- Nom : Test
- Téléphone : 0600000000

**RDV** :
- Date : Demain
- Durée : 30 min

---

## 🎯 Prochaines Fonctionnalités

### Bientôt Disponible (Étape 5)

- **📅 Calendrier interactif**
  - Vue jour / semaine / mois
  - Glisser-déposer
  - Code couleur par statut

### Bientôt Disponible (Étape 6)

- **📊 Dashboard amélioré**
  - Graphiques d'activité
  - Statistiques détaillées
  - Historique

---

## ✅ Checklist Quotidienne

### Le Matin
- [ ] Se connecter
- [ ] Consulter les RDV du jour
- [ ] Vérifier si des patients ont annulé

### Pendant la Journée
- [ ] Marquer les RDV terminés
- [ ] Noter les absences
- [ ] Créer de nouveaux RDV

### Le Soir
- [ ] Mettre à jour tous les statuts
- [ ] Planifier les RDV du lendemain
- [ ] Se déconnecter

---

## 🎓 Formation Rapide

### 5 Minutes pour Démarrer

1. **Minute 1** : S'inscrire
2. **Minute 2** : Créer 2-3 patients tests
3. **Minute 3** : Créer 2-3 RDV
4. **Minute 4** : Tester la recherche
5. **Minute 5** : Changer des statuts

### 30 Minutes pour Maîtriser

- Créer 10 patients
- Planifier une semaine de RDV
- Tester toutes les actions
- Explorer tous les filtres

---

## 📞 Contact et Feedback

### Questions ?

Pour toute question sur l'utilisation :
- Consultez la documentation
- Testez avec des données fictives
- Prenez le temps de découvrir l'interface

---

## 🎉 Félicitations !

Vous êtes maintenant prêt à utiliser **ParaCare** pour gérer votre cabinet !

### Points Clés à Retenir

✅ Créez vos patients d'abord
✅ Planifiez vos rendez-vous ensuite
✅ Mettez à jour les statuts régulièrement
✅ Utilisez la recherche pour gagner du temps
✅ Déconnectez-vous après chaque session

---

**Bon travail avec ParaCare ! 💙**

*Logiciel développé avec ❤️ pour les professionnels paramédicaux*
