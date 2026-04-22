# 🩺 E-BILAN by AFRIQUADIS

> **Plateforme Moderne d'Évaluation de Santé Intelligente**
>
> Analyse votre santé intelligemment. Prévention, bien-être, pharmacie - tout en un.

[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![License](https://img.shields.io/badge/license-proprietary-red.svg)]()

## 🌟 Fonctionnalités Principales

### 🔐 Authentification
- Création de compte
- Connexion sécurisée
- Récupération de mot de passe
- Authentification multi-facteurs

### 🧠 Tableau de Bord Utilisateur
- **E-BILAN**: Évaluation intelligente de santé
- **Pharmacie AFRIQUADIS**: Boutique en ligne
- **Communauté**: Mini réseau social interactif
- **Chat Assistance**: Support client en ligne
- **Historique**: Analyses et prescriptions précédentes

### 🩺 Module E-BILAN
- Collecte d'informations utilisateur
- Questionnaire structuré par systèmes du corps
- Analyse automatique des risques
- Génération de conseils de prévention
- Recommandations de produits
- Export PDF des rapports

### 🛒 Pharmacie
- Catalogue de produits avec images et descriptions
- Détails des bienfaits et prix
- Panier et commande
- Gestion des stocks

### 🌍 Communauté
- Publications avec texte, images, vidéos
- Témoignages clients
- Système de likes et commentaires
- Interactions utilisateurs

### ⚙️ Back-Office Admin
- Gestion des utilisateurs
- Gestion des produits
- Configuration des symptômes et maladies
- Modération du contenu
- Analyses et statistiques

## ⚙️ Technologies

```
Frontend     →  Next.js, React, TypeScript, Tailwind CSS
Backend      →  Node.js, Express, TypeScript
Base Données →  Firebase Firestore
Auth         →  Firebase Authentication
Hébergement  →  Vercel + Firebase
```

## 🚀 Démarrage Rapide

### ⚡ 5 Minutes Setup

```bash
# 1. Clone et install
git clone <repository>
cd ebilan
yarn install

# 2. Configure Firebase
# Voir QUICKSTART.md pour les détails

# 3. Démarrer les serveurs
cd frontend && yarn dev  # Terminal 1
cd backend && yarn dev   # Terminal 2
```

**Frontend**: http://localhost:3000  
**Backend**: http://localhost:5000

### 📚 Documentation

| Document | Description |
|----------|-------------|
| [**QUICKSTART.md**](./QUICKSTART.md) | ⚡ Démarrage rapide (5 min) |
| [**docs/SETUP.md**](./docs/SETUP.md) | 📖 Guide complet d'installation |
| [**docs/API.md**](./docs/API.md) | 🔌 Documentation API |
| [**docs/DATABASE.md**](./docs/DATABASE.md) | 💾 Schéma Firestore |
| [**docs/ROADMAP.md**](./docs/ROADMAP.md) | 🗺️ Feuille de route |
| [**docs/BRANDING.md**](./docs/BRANDING.md) | 🎨 Guide de marque |

### Prérequis
- Node.js 18+
- Yarn ou npm
- Compte Firebase
- Git

### Production Build

```bash
# Build
yarn build

# Tester en production
yarn start
```

## 📁 Structure du Projet

```
ebilan/
├── frontend/
│   ├── app/                    # App Router Next.js
│   ├── components/
│   │   ├── auth/              # Composants authentification
│   │   ├── dashboard/         # Composants tableau de bord
│   │   ├── bilan/             # Module E-BILAN
│   │   ├── pharmacy/          # Module pharmacie
│   │   ├── community/         # Communauté
│   │   └── admin/             # Back-office
│   ├── styles/                # Tailwind CSS
│   ├── lib/                   # Utilitaires et helpers
│   └── types/                 # Types TypeScript
├── backend/
│   ├── src/
│   │   ├── routes/            # Routes API
│   │   ├── controllers/       # Logique métier
│   │   ├── models/            # Schémas Firestore
│   │   ├── middleware/        # Middleware Express
│   │   ├── services/          # Services métier
│   │   └── utils/             # Utilitaires
│   └── config/                # Configuration
├── shared/
│   ├── types/                 # Types partagés
│   └── utils/                 # Utilitaires partagés
└── docs/                      # Documentation
```

## 🔒 Sécurité

- ✅ Authentification Firebase sécurisée
- ✅ Autorisations Firestore granulaires
- ✅ Chiffrement des données sensibles
- ✅ HTTPS en production
- ✅ Validation des données côté client et serveur

## 📱 Responsive Design

- ✅ Mobile-first approach
- ✅ Tablette compatible
- ✅ Desktop optimisé
- ✅ PWA installable
- ✅ Notifications push

## 🎨 Branding AFRIQUADIS

**Couleurs Principales**
- Orange primaire: #FF9D00
- Bleu secondaire: #003366
- Noir accentué: #1A1A1A

**Typographie**
- Sans-serif moderne (Inter, Poppins)
- Hiérarchie visuelle claire
- Animations légères et élégantes

## 📄 Rapports PDF

Les rapports E-BILAN incluent :
- Informations personnelles
- Résultats du bilan
- Analyse des risques
- Recommandations personnalisées
- Produits suggérés
- Date du rapport

## 🧪 Testing

```bash
# Tests unitaires
yarn test

# Coverage
yarn test:coverage

# E2E tests
yarn test:e2e
```

## 📚 Documentation Complète

- [Frontend Setup](./frontend/README.md)
- [Backend API](./backend/README.md)
- [Database Schema](./docs/database.md)
- [API Documentation](./docs/api.md)

## 🤝 Contribution

Les contributions sont bienvenues ! Veuillez :
1. Fork le projet
2. Créer une branche feature
3. Commit vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📝 License

Propriétaire © AFRIQUADIS 2024-2026

## 📞 Support

Pour toute question ou support :
- Email: support@afriquadis.com
- Chat: disponible dans l'application

---

**Version**: 1.0.0  
**Dernière mise à jour**: Mars 2026
