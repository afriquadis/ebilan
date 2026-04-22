# E-BILAN - Guide Setup et Déploiement

## 📋 Table des Matières
1. [Prérequis](#prérequis)
2. [Setup Local](#setup-local)
3. [Configuration Firebase](#configuration-firebase)
4. [Développement](#développement)
5. [Déploiement](#déploiement)
6. [Dépannage](#dépannage)

## Prérequis

### Logiciels Requis
- **Node.js**: v18.0.0 ou supérieur
- **npm**: v9.0.0 ou supérieur
- **Yarn**: v3.0.0 ou supérieur (optionnel mais recommandé)
- **Git**: Dernière version
- **Firebase CLI**: (pour le déploiement)

### Comptes Requis
- **Firebase**: Créer un projet sur [firebase.google.com](https://firebase.google.com)
- **Vercel**: (pour l'hébergement frontend)
- **GitHub**: (pour les CI/CD)

## Setup Local

### 1. Cloner le Référentiel

```bash
git clone <repository-url>
cd ebilan
```

### 2. Installer les Dépendances

```bash
# Utiliser Yarn (recommandé)
yarn install

# Ou utiliser npm
npm install
```

### 3. Créer les Fichiers d'Environnement

#### Frontend: `frontend/.env.local`
```env
NEXT_PUBLIC_FIREBASE_API_KEY=votre_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=votre_id_projet
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=votre_id_messaging
NEXT_PUBLIC_FIREBASE_APP_ID=votre_app_id
NEXT_PUBLIC_API_URL=http://localhost:5000
```

#### Backend: `backend/.env`
```env
BACKEND_PORT=5000
NODE_ENV=development
JWT_SECRET=votre_cle_jwt_super_secrete_ici_min_32_car

# Service Account Firebase
FIREBASE_PROJECT_ID=votre_id_projet
FIREBASE_PRIVATE_KEY_ID=votre_id_cle
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=votre_firebase_sa_email@votre_projet.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=votre_id_client

# URL Frontend
FRONTEND_URL=http://localhost:3000
```

## Configuration Firebase

### 1. Créer un Projet Firebase

1. Aller à [Console Firebase](https://console.firebase.google.com)
2. Cliquer sur "Créer un nouveau projet"
3. Le nommer "E-BILAN"
4. Activer Google Analytics (optionnel)
5. Cliquer sur "Créer un projet"

### 2. Activer la Base de Données Firestore

1. Dans la Console Firebase, aller à "Build" > "Firestore Database"
2. Cliquer sur "Créer une base de données"
3. Commencer en "Mode Production" (ajouter les règles de sécurité plus tard)
4. Sélectionner votre région
5. Créer la base de données

### 3. Activer Firebase Authentication

1. Aller à "Build" > "Authentication"
2. Cliquer sur "Commencer"
3. Activer la méthode de connexion "Email/Mot de passe"

### 4. Obtenir la Clé de Service Account

1. Aller à "Paramètres du projet" > "Service Accounts"
2. Cliquer sur "Générer une nouvelle clé privée"
3. Copier les identifiants vers `backend/.env`

### 5. Créer une Application Web

1. Aller à "Paramètres du projet" > "Vos applications"
2. Cliquer sur l'icône "Web" pour créer une application web
3. Copier la config et coller dans `frontend/.env.local`

### 6. Définir les Règles de Sécurité Firestore

Aller à "Firestore Database" > "Rules" et coller:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Collection utilisateurs
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      allow list: if request.auth != null;
    }

    // Collection bilans
    match /bilans/{bilanId} {
      allow read, write, delete: if request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }

    // Collection produits (lecture publique)
    match /products/{productId} {
      allow read: if true;
      allow write, delete: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Collection posts (communauté)
    match /posts/{postId} {
      allow read: if true;
      allow create, update: if request.auth.uid == resource.data.userId;
      allow delete: if request.auth.uid == resource.data.userId || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'moderator'];
    }

    // Collection messages (support chat)
    match /messages/{messageId} {
      allow read, write: if request.auth.uid == resource.data.userId || request.auth.uid == resource.data.supportAgentId;
    }

    // Collection commandes
    match /orders/{orderId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow list: if request.auth != null;
    }

    // Collection ordonnances
    match /prescriptions/{prescriptionId} {
      allow read: if request.auth.uid == resource.data.userId;
      allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

Cliquer sur "Publier"

## Développement

### Démarrer les Serveurs de Développement

```bash
# Terminal 1: Frontend (port 3000)
cd frontend
yarn dev

# Terminal 2: Backend (port 5000)
cd backend
yarn dev
```

### URLs d'Accès
- **Frontend**: http://localhost:3000
- **API Backend**: http://localhost:5000
- **Émulateur Firestore**: (optionnel, pour tester localement)

### Build & Test

```bash
# Compiler le frontend
yarn workspace frontend build

# Compiler le backend
yarn workspace backend build

# Exécuter les tests (quand implémentés)
yarn test
```

## Déploiement

### Déploiement Frontend (Vercel)

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel
```

**Ou** utiliser l'intégration GitHub:
1. Connecter votre repo GitHub à Vercel
2. Définir les variables d'environnement dans le tableau de bord Vercel
3. Pousser vers la branche main pour déployer automatiquement

### Déploiement Backend (Firebase Cloud Run)

```bash
# Installer gcloud CLI
# https://cloud.google.com/sdk/docs/install

# Se connecter à Google Cloud
gcloud auth login

# Définir le projet
gcloud config set project VOTRE_ID_PROJET

# Déployer
cd backend
gcloud run deploy ebilan-backend \
  --source . \
  --region europe-west1 \
  --allow-unauthenticated

# Remarque: Copier l'URL du service et mettre à jour NEXT_PUBLIC_API_URL
```

### Configuration du Domaine

1. **Frontend**:
   - Ajouter le domaine dans les paramètres du projet Vercel
   - Mettre à jour les enregistrements DNS avec les instructions de Vercel

2. **Backend**:
   - Utiliser l'URL Cloud Run ou ajouter un domaine personnalisé
   - Configurer CORS dans la config backend

### Pipeline CI/CD

Créer `.github/workflows/deploy.yml`:

```yaml
name: Déployer E-BILAN

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: google-github-actions/deploy-cloud-run@v0
        with:
          service: ebilan-backend
          project_id: ${{ secrets.GCP_PROJECT_ID }}
          credentials: ${{ secrets.GCP_SA_KEY }}
          region: europe-west1
```

## Dépannage

### Problèmes de Connexion Firebase

```bash
# Tester la connexion Firebase
firebase login
firebase projects:list
```

### Port Déjà Utilisé

```bash
# Tuer le processus sur le port 3000
lsof -ti:3000 | xargs kill -9

# Tuer le processus sur le port 5000
lsof -ti:5000 | xargs kill -9
```

### Effacer le Cache

```bash
# Frontend
cd frontend && rm -rf .next node_modules
yarn cache clean && yarn install

# Backend
cd backend && rm -rf dist node_modules
yarn cache clean && yarn install
```

### Variables d'Environnement Non Chargées

1. Vérifier que les fichiers `.env` sont dans les bons répertoires
2. Redémarrer les serveurs de développement
3. Vérifier que les noms de variables correspondent exactement
4. Pour le frontend, préfixer avec `NEXT_PUBLIC_`

## Liste de Vérification Production

- [ ] Toutes les variables d'environnement définies
- [ ] Règles Firebase publiées
- [ ] Sauvegardes de base de données configurées
- [ ] Certificats SSL valides
- [ ] CORS configuré
- [ ] Limitation de débit activée
- [ ] Surveillance configurée
- [ ] Rétention des logs définie
- [ ] Index de base de données créés
- [ ] Suivi d'erreurs activé

## Support et Aide

- 📚 [Documentation Next.js](https://nextjs.org/docs)
- 🔥 [Documentation Firebase](https://firebase.google.com/docs)
- 🚀 [Documentation Vercel](https://vercel.com/docs)
- 📞 Email: support@afriquadis.com
