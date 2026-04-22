# ⚙️ Configuration Firestore - E-BILAN

> Guide pour configurer les règles de sécurité Firestore

---

## 📋 Étapes à Faire dans Firebase Console

### 1️⃣ Configurer les Règles de Sécurité

1. Allez à: https://console.firebase.google.com
2. Sélectionnez votre projet: **ebilan-64780**
3. Allez à **Firestore Database** (au menu gauche)
4. Cliquez sur l'onglet **"Rules"**
5. Remplacez le contenu par le fichier `firestore.rules` du projet
6. Cliquez **"Publier"**

### 2️⃣ Initialiser les Collections

Exécutez dans votre terminal:

```bash
cd backend
node scripts/init-firestore.js
```

**Résultat attendu**:
```
🚀 Initialisation Firestore...

📝 Création collection: users...
📝 Création collection: bilans...
📝 Création collection: products...
📝 Création collection: posts...

✅ Firestore initialisé avec succès!

Collections créées:
  ✓ users (1 document exemple)
  ✓ bilans (1 document exemple)
  ✓ products (3 produits)
  ✓ posts (1 post exemple)

🎉 Prêt à lancer l'application!
```

### 3️⃣ Vérifier dans Firebase Console

1. Allez à **Firestore Database**
2. Vous devriez voir les 4 collections:
   - `users`
   - `bilans`
   - `products`
   - `posts`

---

## ✅ C'est Bon!

Firestore est maintenant configuré et prêt. Passez à [LANCER_APPLICATION.md](./LANCER_APPLICATION.md) pour démarrer les serveurs.
