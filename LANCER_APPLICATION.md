# 🚀 COMMANDES POUR LANCER E-BILAN LOCALEMENT

> Tout est configuré! Voici les commandes exactes à exécuter

---

## ✅ Vérification Rapide

Vous devez avoir 2 fichiers créés:
- ✓ `backend/.env` (clés Firebase backend)
- ✓ `frontend/.env.local` (clés Firebase frontend)

---

## 🚀 DÉMARRAGE (5 étapes)

### 1️⃣ Installer les Dépendances Backend

```bash
cd backend
yarn install
```

**Temps**: 2-3 minutes

### 2️⃣ Installer les Dépendances Frontend

```bash
# Dans un autre terminal
cd frontend
yarn install
```

**Temps**: 2-3 minutes

### 3️⃣ Initialiser Firestore (UNE SEULE FOIS)

```bash
cd backend
node scripts/init-firestore.js
```

**Vous devez voir**:
```
✅ Firestore initialisé avec succès!
Collections créées:
  ✓ users
  ✓ bilans
  ✓ products
  ✓ posts
🎉 Prêt à lancer l'application!
```

### 4️⃣ Démarrer le Backend

```bash
# Dans le dossier backend
cd backend
yarn dev
```

**Vous devez voir**:
```
🚀 Backend server running on http://localhost:5000
Environment: development
```

### 5️⃣ Démarrer le Frontend

```bash
# Dans un NEW terminal
cd frontend
yarn dev
```

**Vous devez voir**:
```
▲ Next.js app ready on http://localhost:3000
```

---

## 🎉 ACCÈS AU SITE

✅ Ouvrez dans votre navigateur: **http://localhost:3000**

---

## 🧪 TESTER LES FONCTIONNALITÉS

### 1. S'inscrire
1. Cliquez **"S'inscrire"**
2. Remplissez:
   - Email: `demo@example.com`
   - Mot de passe: `Password123!`
   - Prénom: `Test`
   - Nom: `User`
3. Cliquez **"Créer un compte"**

### 2. Accéder au Dashboard
- Vous devriez voir le **Tableau de Bord**
- Les 4 modules: E-BILAN, Pharmacie, Communauté, Chat

### 3. Tester E-BILAN
1. Cliquez **"Commencer un E-BILAN"**
2. Remplissez le questionnaire
3. Cliquez **"Analyser"**
4. Vous recevrez:
   - ✓ Niveau de risque
   - ✓ Recommandations
   - ✓ Produits suggérés
   - ✓ Option PDF

### 4. Tester Pharmacie
1. Cliquez **"Pharmacie"**
2. Vous verrez les 3 produits examples créés
3. Cliquez sur un produit pour voir les détails

### 5. Tester Communauté
1. Cliquez **"Communauté"**
2. Cliquez **"+ Nouvelle Publication"**
3. Écrivez un post
4. Votre post apparaît dans le feed

### 6. Tester Admin
1. Pour avoir accès Admin, rentrez comme Admin dans Firebase
2. Allez à: http://localhost:3000/admin
3. Vous verrez le **Dashboard Admin**

---

## 🛑 ARRÊTER LES SERVEURS

- Backend: Appuyez sur `CTRL+C` dans le terminal
- Frontend: Appuyez sur `CTRL+C` dans le terminal

---

## ❓ PROBLÈMES COURANTS

### "Port 5000 déjà utilisé"
```bash
# Trouvez le PID
netstat -ano | findstr :5000

# Tuez le processus
taskkill /PID <PID> /F
```

### "Module not found"
```bash
# Réinstaller les dépendances
cd backend
rm -rf node_modules yarn.lock
yarn install
```

### "Erreur Firestore"
- Vérifier que `.env` et `.env.local` sont au bon endroit
- Redémarrer les serveurs
- Vérifier les clés Firebase

### "Variables d'environnement non chargées"
- Redémarrer `yarn dev`
- Les variables NEXT_PUBLIC_ doivent être dans `frontend/.env.local`

---

## 📊 ARCHITECTURE LOCALE

```
http://localhost:3000  ←→  Frontend Next.js
                        ↓
                   API axios
                        ↓
http://localhost:5000  ←→  Backend Express
                        ↓
                   Firebase
                   Firestore
                   Storage
                   Auth
```

---

## 🎯 PROCHAINES ÉTAPES

Une fois que tout fonctionne localement:

1. **Ajouter des données de test** dans Firestore (Admin)
2. **Déployer sur Vercel** (Frontend)
3. **Déployer sur Firebase Cloud Run** (Backend)
4. **Configurer un domaine personnel** (DNS)
5. **Mettre en production** 🚀

---

**✅ C'est bon? Le site fonctionne? Dites-moi pour passer à la production!** 🎉
