# Fichiers et Structure du Projet E-BILAN

## 📁 Aperçu de la Structure du Projet

```
ebilan/
├── .github/
│   └── copilot-instructions.md      # Instructions AI pour le développement
├── .vscode/                         # Paramètres VS Code
├── frontend/                        # Frontend Next.js
│   ├── app/                        # Pages App Router
│   │   ├── layout.tsx              # Layout racine
│   │   ├── page.tsx                # Page d'accueil (redirection)
│   │   ├── login/
│   │   │   └── page.tsx            # Page de connexion
│   │   ├── signup/
│   │   │   └── page.tsx            # Page d'inscription
│   │   └── dashboard/
│   │       ├── page.tsx            # Accueil tableau de bord
│   │       ├── admin/
│   │       │   └── page.tsx        # Tableau de bord admin
│   │       ├── bilan/
│   │       │   └── page.tsx        # Évaluation E-BILAN
│   │       ├── pharmacy/
│   │       │   └── page.tsx        # Catalogue pharmacie
│   │       ├── community/
│   │       │   └── page.tsx        # Forum communauté
│   │       ├── assistance/
│   │       │   └── page.tsx        # Support chat
│   │       └── profile/
│   │           └── page.tsx        # Profil utilisateur
│   ├── components/
│   │   ├── auth/
│   │   │   ├── AuthLayout.tsx      # Wrapper page auth
│   │   │   ├── LoginForm.tsx       # Composant formulaire connexion
│   │   │   └── SignupForm.tsx      # Composant formulaire inscription
│   │   ├── dashboard/
│   │   │   ├── DashboardLayout.tsx # Wrapper tableau de bord
│   │   │   ├── Sidebar.tsx         # Sidebar navigation
│   │   │   └── Navigation.tsx      # Barre top navigation
│   │   ├── bilan/
│   │   │   ├── BilanForm.tsx       # Formulaire évaluation sanitaire
│   │   │   └── BilanResults.tsx    # Résultats et génération PDF
│   │   ├── pharmacy/               # Composants pharmacie (TBD)
│   │   ├── community/              # Composants communauté (TBD)
│   │   ├── admin/                  # Composants admin (TBD)
│   │   └── common/                 # Composants partagés (TBD)
│   ├── lib/
│   │   ├── firebase.ts             # Configuration Firebase
│   │   ├── api.ts                  # Client API avec interceptors
│   │   └── auth.ts                 # Assistants auth Firebase
│   ├── store/
│   │   └── authStore.ts            # Store auth Zustand
│   ├── styles/
│   │   └── globals.css             # Styles globaux
│   ├── types/                      # Définitions de types .tsx
│   ├── package.json                # Dépendances frontend
│   ├── tsconfig.json               # Config TypeScript
│   ├── next.config.js              # Config Next.js
│   ├── tailwind.config.ts          # Config Tailwind CSS
│   ├── postcss.config.js           # Config PostCSS
│   ├── .env.example                # Template environnement
│   └── README.md                   # Documentation frontend
├── backend/
│   ├── src/
│   │   ├── index.ts                # Point d'entrée serveur Express
│   │   ├── config/
│   │   │   ├── firebase.ts         # Setup Firebase Admin SDK
│   │   │   └── index.ts            # Gestionnaire configuration
│   │   ├── routes/
│   │   │   └── auth.ts             # Routes authentification
│   │   ├── controllers/
│   │   │   └── authController.ts   # Logique métier auth
│   │   ├── services/
│   │   │   └── userService.ts      # Opérations BD utilisateurs
│   │   ├── middleware/
│   │   │   └── auth.ts             # Middleware auth JWT
│   │   └── utils/
│   │       └── auth.ts             # Utilitaires auth
│   ├── package.json                # Dépendances backend
│   ├── tsconfig.json               # Config TypeScript
│   ├── .env.example                # Template environnement
│   └── README.md                   # Documentation backend
├── shared/
│   ├── src/
│   │   ├── types/
│   │   │   ├── index.ts            # Définitions de types
│   │   │   └── schemas.ts          # Schémas validation Zod
│   │   └── utils/
│   │       └── helpers.ts          # Utilitaires partagés
│   ├── package.json                # Dépendances partagées
│   └── tsconfig.json               # Config TypeScript
├── docs/
│   ├── SETUP.md                    # Guide setup complet
│   ├── API.md                      # Documentation API
│   ├── DATABASE.md                 # Schéma base de données
│   ├── ROADMAP.md                  # Feuille de route développement
│   └── BRANDING.md                 # Guide système de conception
├── package.json                    # Config monorepo racine
├── tsconfig.json                   # Config TypeScript racine
├── .gitignore                      # Règles git ignore
├── .env.example                    # Template env racine
├── README.md                       # Documentation principale projet
└── QUICKSTART.md                   # Guide démarrage 5 minutes
```

## 📄 Descriptions des Fichiers

### Fichiers Racine
| Fichier | Objectif |
|---------|----------|
| `package.json` | Configuration monorepo avec workspaces |
| `tsconfig.json` | Configuration TypeScript racine |
| `.gitignore` | Motifs git ignore |
| `README.md` | Documentation principale projet |
| `QUICKSTART.md` | Guide démarrage rapide 5 minutes |

### Fichiers Frontend

#### Pages App
- `app/page.tsx` - Page d'accueil (redirection selon auth)
- `app/layout.tsx` - Layout racine avec métadonnées
- `app/login/page.tsx` - Page de connexion
- `app/signup/page.tsx` - Page d'inscription
- `app/dashboard/page.tsx` - Aperçu tableau de bord
- `app/dashboard/admin/page.tsx` - Tableau de bord admin
- `app/dashboard/bilan/page.tsx` - Évaluation sanitaire
- `app/dashboard/pharmacy/page.tsx` - Catalogue produits
- `app/dashboard/community/page.tsx` - Forum communauté
- `app/dashboard/assistance/page.tsx` - Support chat
- `app/dashboard/profile/page.tsx` - Profil utilisateur

#### Composants
- `components/auth/AuthLayout.tsx` - Layout page authentification
- `components/auth/LoginForm.tsx` - Formulaire connexion avec validation
- `components/auth/SignupForm.tsx` - Formulaire inscription avec validation
- `components/dashboard/DashboardLayout.tsx` - Wrapper principal tableau de bord
- `components/dashboard/Sidebar.tsx` - Sidebar navigation
- `components/dashboard/Navigation.tsx` - Barre top navigation
- `components/bilan/BilanForm.tsx` - Évaluation sanitaire multi-étapes
- `components/bilan/BilanResults.tsx` - Affichage résultats et export PDF

#### Librairies et Utils
- `lib/firebase.ts` - Configuration Firebase
- `lib/api.ts` - Client API Axios avec interceptors
- `lib/auth.ts` - Fonctions authentification Firebase
- `store/authStore.ts` - État authentification Zustand
- `styles/globals.css` - Styles globaux et utilitaires

#### Configuration
- `package.json` - Dépendances frontend
- `tsconfig.json` - Configuration TypeScript
- `next.config.js` - Configuration Next.js
- `tailwind.config.ts` - Thème Tailwind CSS
- `postcss.config.js` - Configuration PostCSS
- `.env.example` - Template variables d'environnement

### Fichiers Backend

#### Serveur
- `src/index.ts` - Setup serveur Express et routes

#### Configuration
- `src/config/firebase.ts` - Setup Firebase Admin SDK
- `src/config/index.ts` - Configuration application

#### Routes API
- `src/routes/auth.ts` - Points d'accès authentification

#### Controllers
- `src/controllers/authController.ts` - Logique métier auth

#### Services
- `src/services/userService.ts` - Opérations BD utilisateurs

#### Middleware
- `src/middleware/auth.ts` - Middleware authentification JWT

#### Utils
- `src/utils/auth.ts` - Utilitaires authentification

#### Configuration
- `package.json` - Dépendances backend
- `tsconfig.json` - Configuration TypeScript
- `.env.example` - Template variables d'environnement

### Code Partagé

#### Types
- `src/types/index.ts` - Définitions de types TypeScript
- `src/types/schemas.ts` - Schémas validation Zod

#### Utils
- `src/utils/helpers.ts` - Fonctions utilitaires partagées

### Documentation

| Fichier | Objectif |
|---------|----------|
| `docs/SETUP.md` | Guide setup et déploiement complet |
| `docs/API.md` | Documentation points d'accès API |
| `docs/DATABASE.md` | Schéma Firestore et index |
| `docs/ROADMAP.md` | Feuille de route et chronologie développement |
| `docs/BRANDING.md` | Système de conception et guide marque |
| `frontend/README.md` | Documentation spécifique frontend |
| `backend/README.md` | Documentation spécifique backend |

## 🔄 Relations entre Fichiers

```
Flux Authentification:
├── frontend/components/auth/LoginForm.tsx
├── frontend/lib/auth.ts (Firebase)
├── backend/routes/auth.ts
├── backend/controllers/authController.ts
└── backend/services/userService.ts

Gestion d'État:
├── frontend/store/authStore.ts (Zustand)
└── frontend/lib/api.ts (Client Axios)

Type-Safety:
├── shared/src/types/index.ts
├── shared/src/types/schemas.ts (Zod)
├── frontend/types/
└── backend utilise les types partagés
```

## 📊 Statistiques Code

- **Total Fichiers**: 50+
- **Fichiers TypeScript**: 25+
- **Composants React**: 15+
- **Pages**: 10+
- **Fichiers Configuration**: 10+
- **Fichiers Documentation**: 7+
- **Total Lignes de Code**: 5000+

## 🚀 Fonctionnalités Prêtes à Utiliser

✅ Authentification  
✅ Tableau de Bord  
✅ Évaluation Sanitaire (E-BILAN)  
✅ UI Pharmacie  
✅ Forum Communauté  
✅ Interface Chat  
✅ Profil Utilisateur  
✅ Tableau de Bord Admin  
✅ Génération PDF  
✅ Design Responsive

## 🔜 To Implement

⏳ Database Operations (Firestore integration)  
⏳ Payment Processing  
⏳ Email Notifications  
⏳ File Uploads  
⏳ Real-time Chat  
⏳ Advanced Search  
⏳ Analytics  
⏳ Testing Suite  

## 📖 File Navigation Tips

**Want to...**
- Change login UI? → `frontend/components/auth/LoginForm.tsx`
- Add new API endpoint? → `backend/src/routes/` + `backend/src/controllers/`
- Update database schema? → `docs/DATABASE.md` + `backend/src/services/`
- Modify dashboard? → `frontend/app/dashboard/page.tsx`
- Update colors/styling? → `frontend/tailwind.config.ts` + `frontend/styles/globals.css`
- Change theme? → `docs/BRANDING.md` + `frontend/tailwind.config.ts`

---

**Last Updated**: March 31, 2026

