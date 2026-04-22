# Frontend - E-BILAN

Application React/Next.js pour la plateforme E-BILAN.

## 🚀 Démarrage Rapide

### Installation

```bash
cd frontend
yarn install
# ou npm install
```

### Variables d'environnement

Créez un fichier `.env.local` à la racine du dossier frontend:

```
NEXT_PUBLIC_FIREBASE_API_KEY=votre_clé_api
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=votre_domaine
NEXT_PUBLIC_FIREBASE_PROJECT_ID=votre_projet_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=votre_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=votre_id
NEXT_PUBLIC_FIREBASE_APP_ID=votre_app_id
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Développement

```bash
yarn dev
```

L'application sera disponible sur `http://localhost:3000`

## 📁 Structure

```
frontend/
├── app/                    # App Router (Pages)
├── components/
│   ├── auth/              # Authentification
│   ├── dashboard/         # Tableau de bord
│   ├── bilan/             # Module E-BILAN
│   ├── pharmacy/          # Pharmacie
│   ├── community/         # Communauté
│   └── admin/             # Back-office
├── lib/                   # Utilitaires
├── store/                 # État Zustand
├── styles/                # Styles CSS
└── types/                 # Types TypeScript
```

## 🔑 Fonctionnalités

- ✅ Authentification Firebase
- ✅ Design responsive
- ✅ Tableau de bord personnalisé
- ✅ Module E-BILAN (en cours)
- ✅ Boutique (en cours)
- ✅ Communauté (en cours)

## 📦 Dépendances Principales

- Next.js 14
- React 18
- Firebase
- TypeScript
- Tailwind CSS
- React Hook Form
- Zustand
- Framer Motion

## 🛠️ Build

```bash
yarn build
yarn start
```

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
