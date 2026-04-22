# Backend - E-BILAN

API Express.js pour la plateforme E-BILAN.

## 🚀 Démarrage Rapide

### Installation

```bash
cd backend
yarn install
# ou npm install
```

### Variables d'environnement

Créez un fichier `.env` à la racine du dossier backend:

```
BACKEND_PORT=5000
NODE_ENV=development
JWT_SECRET=votre_secret_jwt

# Firebase Service Account
FIREBASE_PROJECT_ID=votre_projet_id
FIREBASE_PRIVATE_KEY_ID=votre_key_id
FIREBASE_PRIVATE_KEY=votre_private_key
FIREBASE_CLIENT_EMAIL=votre_email
FIREBASE_CLIENT_ID=votre_client_id

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Développement

```bash
yarn dev
```

L'API sera disponible sur `http://localhost:5000`

## 📁 Structure

```
backend/src/
├── routes/                # Définition des routes
├── controllers/           # Logique des endpoints
├── services/             # Services métier
├── middleware/           # Middleware Express
├── models/               # Schémas/Modèles
├── utils/                # Utilitaires
└── config/               # Configuration
```

## 🔑 Endpoints API

### Authentication

- `POST /api/auth/signup` - Créer un compte
- `POST /api/auth/login` - Se connecter
- `POST /api/auth/logout` - Se déconnecter
- `POST /api/auth/refresh` - Rafraîchir le token

### Bilan (à implémenter)

- `POST /api/bilan` - Créer un bilan
- `GET /api/bilan/:id` - Récupérer un bilan
- `GET /api/bilan/user/:userId` - Récupérer les bilans de l'utilisateur
- `PUT /api/bilan/:id` - Mettre à jour un bilan
- `DELETE /api/bilan/:id` - Supprimer un bilan

### Products (à implémenter)

- `GET /api/products` - Lister les produits
- `GET /api/products/:id` - Récupérer un produit
- `POST /api/products` - Créer un produit (admin)
- `PUT /api/products/:id` - Mettre à jour un produit (admin)
- `DELETE /api/products/:id` - Supprimer un produit (admin)

## 🛡️ Sécurité

- Authentification JWT
- Validation des données avec Zod
- CORS configuré
- Erreurs gérées correctement

## 📦 Dépendances Principales

- Express.js
- Firebase Admin SDK
- TypeScript
- JWT (jsonwebtoken)
- Zod (Validation)

## 🛠️ Build et Déploiement

```bash
# Compilation TypeScript
yarn build

# Lancer le serveur compilé
yarn start
```

## 📚 Documentation API

Voir le fichier `docs/API.md` pour la documentation complète des endpoints.

## 🚀 Déploiement sur Firebase Cloud Run

```bash
# Build et déploiement
gcloud builds submit --tag gcr.io/PROJECT_ID/ebilan-backend
gcloud run deploy ebilan-backend --image gcr.io/PROJECT_ID/ebilan-backend
```
