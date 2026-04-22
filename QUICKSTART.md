# E-BILAN - Guide Démarrage Rapide

## 🚀 Démarrer en 5 Minutes

### Étape 1: Cloner et Installer (2 min)

```bash
git clone <repository-url>
cd ebilan
yarn install
```

### Étape 2: Configurer Firebase (2 min)

1. Aller à [firebase.google.com](https://firebase.google.com)
2. Créer un nouveau projet appelé "E-BILAN"
3. Obtenir votre config Web SDK et clé Service Account
4. Créer ces fichiers:

**`frontend/.env.local`:**
```env
NEXT_PUBLIC_FIREBASE_API_KEY=copier_depuis_firebase
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=copier_depuis_firebase
NEXT_PUBLIC_FIREBASE_PROJECT_ID=copier_depuis_firebase
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=copier_depuis_firebase
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=copier_depuis_firebase
NEXT_PUBLIC_FIREBASE_APP_ID=copier_depuis_firebase
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**`backend/.env`:**
```env
BACKEND_PORT=5000
NODE_ENV=development
JWT_SECRET=votre_cle_secrete_ici_la_rendre_longue
FIREBASE_PROJECT_ID=votre_id_projet
FIREBASE_PRIVATE_KEY_ID=votre_id_cle
FIREBASE_PRIVATE_KEY=votre_cle_privee
FIREBASE_CLIENT_EMAIL=votre_email
FIREBASE_CLIENT_ID=votre_id_client
FRONTEND_URL=http://localhost:3000
```

### Étape 3: Démarrer les Serveurs de Développement (1 min)

**Terminal 1:**
```bash
cd frontend
yarn dev
```

**Terminal 2:**
```bash
cd backend
yarn dev
```

### Terminé! 🎉

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## 📝 Créer un Compte de Test

1. Aller à http://localhost:3000
2. Cliquer sur "Créer un compte"
3. Remplir vos informations et soumettre
4. Vous serez redirigé vers le tableau de bord

## 🧪 Fonctionnalités à Essayer

### 1. Compléter une Évaluation Sanitaire
- Naviguer vers **E-BILAN** depuis le tableau de bord
- Répondre aux questions de santé
- Obtenir une analyse personnalisée
- **Télécharger le rapport PDF**

### 2. Parcourir la Pharmacie
- Aller à **Pharmacie**
- Filtrer par catégorie
- Ajouter des articles au panier

### 3. Rejoindre la Communauté
- Visiter **Communauté**
- Créer des posts
- Aimer et commenter les posts

### 4. Chat de Support
- Cliquer sur **Assistance Chat**
- Envoyer un message de test
- (Réponses automatisées pour la démo)

### 5. Voir le Profil
- Cliquer sur votre avatar de profil
- Voir les statistiques et paramètres

## 📚 Documentation

| Document | Objectif |
|----------|---------|
| [SETUP.md](./docs/SETUP.md) | Guide setup complet et déploiement |
| [API.md](./docs/API.md) | Points d'accès API et documentation |
| [DATABASE.md](./docs/DATABASE.md) | Schéma Firestore et index |
| [ROADMAP.md](./docs/ROADMAP.md) | Feuille de route développement |
| [BRANDING.md](./docs/BRANDING.md) | Système de conception et guide marque |

## 🐛 Dépannage

### Les Ports Sont Déjà Utilisés?
```bash
# Tuer le processus sur le port 3000
lsof -ti:3000 | xargs kill -9

# Tuer le processus sur le port 5000
lsof -ti:5000 | xargs kill -9
```

### Les Variables d'Environnement Ne Fonctionnent Pas?
1. Assurez-vous d'être dans le bon répertoire
2. Le nom du fichier doit être exactement `.env.local` (frontend) ou `.env` (backend)
3. Redémarrer votre serveur de développement
4. Vérifier les noms de variables pour les typos

### Erreur de Connexion Firebase?
1. Vérifier que les identifiants sont corrects
2. Assurez-vous que la base de données Firestore est créée
3. Vérifier la connexion réseau
4. Vérifier les paramètres CORS dans le backend

### Module Non Trouvé?
```bash
# Effacer node_modules et réinstaller
rm -rf node_modules
yarn cache clean
yarn install
```

## 📞 Support

- 📧 Email: support@afriquadis.com
- 💬 Discord: [Rejoindre le serveur](https://discord.gg/ebilan)
- 🐛 Signaler: [Problèmes GitHub](https://github.com/afriquadis/ebilan/issues)

## 📄 Licence

Propriétaire © AFRIQUADIS 2024

---

**Étapes Suivantes:**
- [ ] Complete the setup guide
- [ ] Deploy to production
- [ ] Add more features from roadmap
- [ ] Implement payment system
- [ ] Add AI health recommendations
