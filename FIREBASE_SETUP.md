# 🔥 Guide Firebase Setup - E-BILAN

> Guide détaillé pour configurer Firebase et lancer le site localement

---

## 📋 Étape 1: Récupérer les Clés Firebase

### 1.1 - Accédez à Firebase Console
1. Allez à https://console.firebase.google.com
2. **Sélectionnez votre projet** (ou créez-en un nouveau)
3. Cliquez sur ⚙️ **Project Settings** (en bas à gauche)

### 1.2 - Récupérez les Clés pour le Backend
1. Allez à l'onglet **Service Accounts**
2. Cliquez **"Generate New Private Key"**
3. Un fichier JSON sera téléchargé

**Dans ce fichier, cherchez et notez**:
```
project_id: "votre-project-id"
private_key_id: "..."
private_key: "-----BEGIN PRIVATE KEY-----..."
client_email: "firebase-adminsdk-xxxxx@...iam.gserviceaccount.com"
client_id: "123456789..."
```

### 1.3 - Récupérez les Clés pour le Frontend
1. Allez à **Project Settings** → **Your Apps**
2. Sous l'icône Web (ou créez une nouvelle app)
3. Cliquez sur la config de votre app
4. Vous verrez quelque chose comme:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "votre-project.firebaseapp.com",
  projectId: "votre-project",
  storageBucket: "votre-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcd..."
};
```

---

## 🔐 Étape 2: Configurer les Variables d'Environnement

### 2.1 - Backend (.env)

Créez le fichier `backend/.env`:

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=votre-project-id
FIREBASE_PRIVATE_KEY_ID=xxxxx
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBA...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@votre-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=123456789

# Server Configuration
BACKEND_PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-must-be-at-least-32-characters-long-!!!
FRONTEND_URL=http://localhost:3000
```

**⚠️ IMPORTANT - Pour FIREBASE_PRIVATE_KEY**:
- Copier la clé privée du fichier JSON
- Remplacer les retours à la ligne par `\n`
- Exemple:
  ```env
  FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvg...\nxyz...\n-----END PRIVATE KEY-----\n"
  ```

### 2.2 - Frontend (.env.local)

Créez le fichier `frontend/.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyD...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=votre-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=votre-project
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=votre-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcd...
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_APP_NAME=E-BILAN by AFRIQUADIS
```

---

## 💾 Étape 3: Créer les Collections Firestore

### 3.1 - Allez à Firestore Database
1. Dans Firebase Console, allez à **Firestore Database**
2. Cliquez **"Créer une base de données"**
3. Mode: **Production** (avec les règles par défaut)
4. Zone: **Belgium (europe-west1)**

### 3.2 - Créez les Collections

**Collection 1: users**
```
users/ (collection)
  └─ {userId} (document)
      ├─ email: string
      ├─ firstName: string
      ├─ lastName: string
      ├─ role: string (user/admin)
      ├─ settings: object
      ├─ createdAt: timestamp
      └─ updatedAt: timestamp
```

**Collection 2: bilans**
```
bilans/ (collection)
  └─ {bilanId} (document)
      ├─ userId: string
      ├─ age: number
      ├─ gender: string
      ├─ symptoms: object
      ├─ riskLevel: string (low/moderate/high)
      ├─ recommendations: array
      ├─ createdAt: timestamp
      └─ updatedAt: timestamp
```

**Collection 3: products**
```
products/ (collection)
  └─ {productId} (document)
      ├─ name: string
      ├─ description: string
      ├─ category: string
      ├─ price: number
      ├─ stock: number
      ├─ imageUrl: string
      ├─ rating: number
      ├─ reviews: number
      ├─ createdAt: timestamp
      └─ updatedAt: timestamp
```

**Collection 4: posts**
```
posts/ (collection)
  └─ {postId} (document)
      ├─ userId: string
      ├─ userName: string
      ├─ title: string
      ├─ content: string
      ├─ category: string
      ├─ likes: array
      ├─ comments: array
      ├─ flags: array
      ├─ createdAt: timestamp
      └─ updatedAt: timestamp
```

### 3.3 - Configurez les Règles de Sécurité

1. Allez à **Firestore Database** → **Rules**
2. Remplacez le contenu par:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Les utilisateurs peuvent lire/écrire leurs propres données
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      allow list: if request.auth.token.admin == true;
    }
    
    // Les bilans appartiennent à l'utilisateur
    match /bilans/{document=**} {
      allow create: if request.auth.uid != null;
      allow read, update, delete: if request.auth.uid == resource.data.userId;
    }
    
    // Les produits sont publics en lecture, admin en écriture
    match /products/{document=**} {
      allow read: if true;
      allow create, update, delete: if request.auth.token.admin == true;
    }
    
    // Communauté publique en lecture
    match /posts/{document=**} {
      allow read: if true;
      allow create: if request.auth.uid != null;
      allow update, delete: if request.auth.uid == resource.data.userId;
    }
    
    // Ordres (futur)
    match /orders/{document=**} {
      allow read, create: if request.auth.uid != null;
      allow update: if request.auth.uid == resource.data.userId || request.auth.token.admin == true;
    }
    
    // Messages (futur)
    match /messages/{document=**} {
      allow read, write: if request.auth.uid != null;
    }
  }
}
```

3. Cliquez **"Publier"**

---

## 🧪 Étape 4: Tester Localement

### 4.1 - Installer les Dépendances

```bash
# Backend
cd backend
yarn install

# Frontend
cd ../frontend
yarn install

# Vérifier les types
cd ../backend && yarn type-check
cd ../frontend && yarn type-check
```

### 4.2 - Démarrer les Serveurs

**Terminal 1 - Backend**:
```bash
cd backend
yarn dev
```
Vous devez voir:
```
🚀 Backend server running on http://localhost:5000
Environment: development
```

**Terminal 2 - Frontend**:
```bash
cd frontend
yarn dev
```
Vous devez voir:
```
▲ Next.js app ready on http://localhost:3000
```

### 4.3 - Tester le Site

1. Ouvrez http://localhost:3000
2. Cliquez sur **"S'inscrire"**
3. Remplissez le formulaire:
   - Email: `test@example.com`
   - Mot de passe: `Test123!@#`
   - Prénom: "Test"
   - Nom: "User"
4. Cliquez **"Créer un compte"**
5. Vous devez voir le **Dashboard** ✅

### 4.4 - Tester les Modules

#### E-BILAN
1. Cliquez sur **"Commencer un E-BILAN"**
2. Remplissez le questionnaire
3. Cliquez **"Analyser"**
4. Vous devez voir:
   - Niveau de risque
   - Recommandations
   - Produits suggérés
   - Option PDF ✅

#### Pharmacie
1. Cliquez sur **"Pharmacie"**
2. Vous devez voir les produits (zone vide pour l'instant)
3. Plus tard: ajouter des produits via l'Admin ✅

#### Communauté
1. Cliquez sur **"Communauté"**
2. Cliquez **"+ Nouvelle Publication"**
3. Écrivez un post
4. Vous devez voir votre post dans le feed ✅

#### Admin
1. Allez à http://localhost:3000/admin
2. Vous devez voir le **Dashboard Admin** ✅

### 4.5 - Tester les API

```bash
# Health check
curl http://localhost:5000/health
# Réponse: {"status":"OK","timestamp":"..."}

# Créer un utilisateur (exemple)
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Password123","firstName":"Test","lastName":"User"}'
```

---

## ✅ Checklist Complétion

- [ ] Clés Firebase récupérées
- [ ] `backend/.env` créé et rempli
- [ ] `frontend/.env.local` créé et rempli
- [ ] Collections Firestore créées (users, bilans, products, posts)
- [ ] Règles de sécurité Firestore publiées
- [ ] `yarn install` terminal backend ✅
- [ ] `yarn install` terminal frontend ✅
- [ ] `yarn dev` backend lancé ✅
- [ ] `yarn dev` frontend lancé ✅
- [ ] Page d'accueil accessible (http://localhost:3000) ✅
- [ ] Inscription fonctionnelle ✅
- [ ] Dashboard visible ✅
- [ ] E-BILAN fonctionnel ✅
- [ ] Pharmacie affichée ✅
- [ ] Communauté fonctionnelle ✅
- [ ] Admin accessible ✅

---

## 🆘 Troubleshooting

### Error: "Cannot find module '.env'"
```bash
# Solution: Installer dotenv
cd backend && yarn add dotenv
```

### Error: "Firebase Config Error"
- Vérifier que `FIREBASE_PROJECT_ID` est correct
- Vérifier que `FIREBASE_PRIVATE_KEY` n'a pas de `/n` (doit être `\n`)
- Redémarrer le serveur backend

### Error: "Port 5000 already in use"
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Error: "NEXT_PUBLIC variables not working"
- Les variables NEXT_PUBLIC doivent être dans `frontend/.env.local`
- Les autres variables dans `.env` (sans NEXT_PUBLIC)
- Redémarrer `yarn dev` après modification

### Error: "Firestore permission denied"
- Vérifier les Security Rules Firestore
- Vérifier que l'utilisateur est authentifié
- Vérifier que le UID dans les données correspond

---

## 🎉 Prochaines Étapes

Une fois que tout fonctionne localement:

1. **Ajouter des Données de Test**:
   - Admin créer des produits dans la pharmacie
   - Créer des posts dans la communauté
   - Générer des bilans

2. **Déployer sur Vercel** (Frontend):
   - Push sur GitHub
   - Connecter à Vercel
   - Ajouter les variables NEXT_PUBLIC
   - Deploy

3. **Déployer sur Firebase** (Backend):
   - Build: `cd backend && yarn build`
   - Deploy: `firebase deploy`

4. **Configurer le Domaine**:
   - Acheter domaine
   - Configurer DNS
   - SSL/HTTPS automatique

---

**État**: 🚀 Ready for Local Testing

