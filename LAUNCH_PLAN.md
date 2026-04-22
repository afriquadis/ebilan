# 🚀 Plan de Lancement Complet - E-BILAN

> **Objectif**: Mettre en ligne complètement le site E-BILAN en production

---

## 📊 État Actuel du Projet

### ✅ COMPLÉTÉ (Phase 1 & 2)
- [x] Frontend (11 pages, 15+ composants)
- [x] Backend API (46+ endpoints)
- [x] Documentation (100% en français)
- [x] Design system (Tailwind CSS + branding)
- [x] Authentification (Firebase Auth)

### ⏳ À TERMINER (Phase 3 - Production)
- [ ] Configuration Firebase production
- [ ] Variables d'environnement (.env)
- [ ] Installation des dépendances
- [ ] Tests et validation
- [ ] Déploiement frontend (Vercel)
- [ ] Déploiement backend (Firebase Cloud Run)
- [ ] Mise en ligne du domaine
- [ ] Configuration CDN et SSL

---

## 🎯 PHASE 3: PRÉPARATION PRODUCTION (TODAY)

### Étape 1️⃣: Configuration Firebase
**Durée**: 30 min

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Créez un nouveau projet: `ebilan-prod`
3. **Service Account** (Backend):
   - Allez à: Settings → Service Accounts
   - Cliquez "Generate New Private Key"
   - Récupérez les infos:
     - `FIREBASE_PROJECT_ID`
     - `FIREBASE_PRIVATE_KEY` 
     - `FIREBASE_CLIENT_EMAIL`
     - `FIREBASE_PRIVATE_KEY_ID`
     - `FIREBASE_CLIENT_ID`

4. **Web SDK** (Frontend):
   - Allez à: Project Settings → Your apps
   - Créez une nouvelle app Web
   - Récupérez les infos:
     - `NEXT_PUBLIC_FIREBASE_API_KEY`
     - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
     - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
     - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
     - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
     - `NEXT_PUBLIC_FIREBASE_APP_ID`

### Étape 2️⃣: Créer les Collections Firestore
**Durée**: 15 min

Créez ces collections dans Firebase:
```
bilans/              (Assessments)
├─ userId (string)
├─ symptoms (object)
├─ riskLevel (string)
├─ recommendations (array)
├─ createdAt (timestamp)
└─ updatedAt (timestamp)

products/            (Pharmacy catalog)
├─ name (string)
├─ category (string)
├─ price (number)
├─ stock (number)
├─ description (string)
├─ imageUrl (string)
├─ rating (number)
└─ createdAt (timestamp)

users/               (User profiles)
├─ email (string)
├─ firstName (string)
├─ lastName (string)
├─ role (string: user/admin)
├─ settings (object)
├─ createdAt (timestamp)
└─ updatedAt (timestamp)

posts/               (Community)
├─ userId (string)
├─ title (string)
├─ content (string)
├─ category (string)
├─ likes (array)
├─ comments (array)
├─ flags (array)
├─ createdAt (timestamp)
└─ updatedAt (timestamp)

orders/              (Future - Ecommerce)
├─ userId (string)
├─ products (array)
├─ total (number)
├─ status (string)
├─ createdAt (timestamp)
└─ deliveredAt (timestamp)

messages/            (Future - Chat)
├─ conversationId (string)
├─ senderId (string)
├─ content (string)
├─ createdAt (timestamp)
└─ read (boolean)
```

**Sécurité Firestore (Security Rules)**:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Les utilisateurs voient leurs propres données
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Les bilans appartiennent à l'utilisateur
    match /bilans/{bilanId} {
      allow read, write: if request.auth.uid == resource.data.userId;
    }
    
    // Les produits sont publics en lecture
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth.token.admin == true;
    }
    
    // Communauté publique en lecture
    match /posts/{postId} {
      allow read: if true;
      allow create: if request.auth.uid != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
  }
}
```

### Étape 3️⃣: Configurer les Variables d'Environnement
**Durée**: 10 min

**Backend** - créer `backend/.env`:
```env
# Firebase
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@...iam.gserviceaccount.com
FIREBASE_CLIENT_ID=123456789

# Server
BACKEND_PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-min-32-chars-here
FRONTEND_URL=http://localhost:3000
```

**Frontend** - créer `frontend/.env.local`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef123456
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_NAME=E-BILAN by AFRIQUADIS
```

### Étape 4️⃣: Installer et Tester Localement
**Durée**: 20 min

```bash
# 1. Dépendances Backend
cd backend
yarn install

# 2. Dépendances Frontend
cd ../frontend
yarn install

# 3. Vérifier les types TypeScript
cd ../backend && yarn type-check
cd ../frontend && yarn type-check

# 4. Tester le backend
cd ../backend
yarn dev
# Devrait afficher: 🚀 Backend running on http://localhost:5000

# 5. Tester le frontend (nouveau terminal)
cd frontend
yarn dev
# Devrait afficher: ▲ Next.js app ready on http://localhost:3000
```

**Tester les endpoints** (avec Postman ou cURL):
```bash
# Health check
curl http://localhost:5000/health

# Authentification
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Password123","firstName":"Test","lastName":"User"}'
```

---

## 🌐 PHASE 4: DÉPLOIEMENT (Week 1)

### Étape 1: Déployer Frontend sur Vercel
**Durée**: 15 min

1. Poussez le code sur GitHub
2. Allez sur [Vercel.com](https://vercel.com)
3. Connectez votre repo GitHub
4. Configurez les variables d'environnement (Frontend)
5. **Deploy**

**Variables à ajouter dans Vercel**:
```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_API_URL=https://your-backend-api.com
NEXT_PUBLIC_APP_NAME=E-BILAN by AFRIQUADIS
```

**Résultat**: `https://ebilan.vercel.app` 🚀

### Étape 2: Déployer Backend sur Firebase Cloud Run
**Durée**: 30 min

```bash
# 1. Installer Firebase CLI
npm install -g firebase-tools

# 2. Authentifier
firebase login

# 3. Initialiser Cloud Run deployment
cd backend
firebase init hosting

# 4. Build et déploy
yarn build
firebase deploy --only hosting

# Alternative: Deploy sur Cloud Run manuellement
gcloud run deploy ebilan-backend \
  --runtime nodejs18 \
  --region europe-west1 \
  --allow-unauthenticated \
  --set-env-vars FIREBASE_PROJECT_ID=your-project-id,...
```

**Résultat**: `https://ebilan-backend-xxx.run.app` 🚀

### Étape 3: Configurer le Domaine
**Durée**: 1-2h

1. **Achetez un domaine**: `ebilan.africa` ou `ebilan.com`
2. **Configurez le DNS**:
   - Frontend (Vercel): Pointez vers Vercel nameservers
   - Backend: CNAME vers Cloud Run
3. **SSL/HTTPS**: Automatique avec Vercel et Firebase

**Configuration DNS exemple**:
```
ebilan.africa           → Vercel nameservers
api.ebilan.africa       → Cloud Run CNAME
```

---

## ✅ LISTE DE VÉRIFICATION PRE-LAUNCH

- [ ] Firebase Project créé et configuré
- [ ] Collections Firestore créées
- [ ] Security Rules Firestore configurées
- [ ] Variables .env Backend configurées
- [ ] Variables .env Frontend configurées
- [ ] Dépendances installées et testées
- [ ] Tests locaux réussis (http://localhost:3000)
- [ ] Frontend déployé sur Vercel
- [ ] Backend déployé sur Firebase Cloud Run
- [ ] Domaine pointant vers les services
- [ ] SSL/HTTPS fonctionne
- [ ] Email de test reçu d'authentification
- [ ] Bilan créé avec succès (E2E test)
- [ ] Produits affichés (Pharmacy test)
- [ ] Post créé dans communauté (Community test)
- [ ] Rapport PDF généré
- [ ] Admin dashboard accessible
- [ ] Analytics configuré
- [ ] Sauvegardes automatiques configurées
- [ ] Monitoring en place

---

## 📚 Ressources Essentielles

| Ressource | Lien |
|-----------|------|
| Firebase Console | https://console.firebase.google.com |
| Vercel Dashboard | https://vercel.com/dashboard |
| Google Cloud Console | https://console.cloud.google.com |
| Firebase Documentation | https://firebase.google.com/docs |
| Next.js Deployment | https://nextjs.org/docs/deployment |

---

## 🆘 Troubleshooting

### Le backend ne démarre pas
```bash
# Vérifier les erreurs
cd backend && yarn dev

# Erreur comune: Port occupé
lsof -i :5000
kill -9 <PID>
```

### Les variables .env ne sont pas chargées
```bash
# Frontend: Préfixe NEXT_PUBLIC_ obligatoire
# Backend: Chargé automatiquement par dotenv

# Vérifier:
console.log(process.env.JWT_SECRET)
```

### Connection Firebase échoue
```bash
# Vérifier:
1. FIREBASE_PROJECT_ID correct
2. FIREBASE_PRIVATE_KEY pas modifié
3. Sécurité Firestore rules correctes
```

---

## 📞 Support

Pour toute question:
- Documentation: Voir [docs/](./docs/)
- Issues GitHub: Créer une issue
- Email: support@afriquadis.com

---

**Durée totale estimée**: 4-6 heures  
**Coût**: Gratuit (Firebase free tier, Vercel hobby free)  
**Prêt le**: **Aujourd'hui** ✅

