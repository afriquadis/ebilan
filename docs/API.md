# Documentation API

## URL de Base
```
http://localhost:5000/api
```

## Authentification
Tous les endpoints protégés requièrent un Bearer Token JWT dans l'en-tête Authorization:
```
Authorization: Bearer <token>
```

## Points d'Accès

### Authentification

#### POST /auth/signup
Créer un nouveau compte utilisateur

**Requête:**
```json
{
  "email": "user@example.com",
  "firstName": "Jean",
  "lastName": "Dupont",
  "firebaseUid": "firebase_uid_here"
}
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user123",
      "email": "user@example.com",
      "firstName": "Jean",
      "lastName": "Dupont",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

#### POST /auth/login
Se connecter avec les identifiants

**Requête:**
```json
{
  "email": "user@example.com",
  "firebaseUid": "firebase_uid_here"
}
```

**Réponse:**
```json
{
  "success": true,
  "data": {
    "user": {...},
    "token": "jwt_token_here"
  }
}
```

### Bilan (À implémenter)

#### POST /bilan
Créer un nouveau bilan

**En-têtes:**
```
Authorization: Bearer <token>
```

**Requête:**
```json
{
  "age": 30,
  "gender": "male",
  "height": 180,
  "weight": 75,
  "symptoms": {
    "cardiovascular": [...],
    "respiratory": [...]
  }
}
```

#### GET /bilan/:id
Récupérer un bilan spécifique

#### GET /bilan/user/:userId
Récupérer tous les bilans d'un utilisateur

#### PUT /bilan/:id
Mettre à jour un bilan

#### DELETE /bilan/:id
Supprimer un bilan

### Produits (À implémenter)

#### GET /products
Récupérer la liste des produits

**Paramètres de Requête:**
- `category`: Filtrer par catégorie
- `limit`: Nombre max de résultats (défaut: 20)
- `skip`: Nombre de résultats à passer (défaut: 0)

#### GET /products/:id
Récupérer les détails d'un produit

#### POST /products
Créer un nouveau produit (Admin)

**En-têtes:**
```
Authorization: Bearer <admin_token>
```

#### PUT /products/:id
Mettre à jour un produit (Admin)

#### DELETE /products/:id
Supprimer un produit (Admin)

### Utilisateurs (À implémenter)

#### GET /users/:id
Récupérer les informations de l'utilisateur

#### PUT /users/:id
Mettre à jour les informations de l'utilisateur

#### GET /users
Lister tous les utilisateurs (Admin)

#### DELETE /users/:id
Supprimer un utilisateur (Admin)

### Communauté (À implémenter)

#### POST /posts
Créer une nouvelle publication

#### GET /posts
Récupérer les publications du flux

#### GET /posts/:id
Récupérer une publication spécifique

#### POST /posts/:id/like
Aimer une publication

#### POST /posts/:id/comment
Ajouter un commentaire

#### DELETE /posts/:id
Supprimer une publication

## Codes d'Erreur

- `200` - Succès
- `201` - Créé
- `400` - Requête invalide
- `401` - Non authentifié
- `403` - Accès refusé
- `404` - Entrée non trouvée
- `500` - Erreur serveur

## Limitation de Débit

- 100 requêtes par minute par IP
- 1000 requêtes par heure par utilisateur

## WebSocket (Chat)

```
wss://api.ebilan.com/socket
```

Événements:
- `message:send` - Envoyer un message
- `message:receive` - Recevoir un message
- `typing:start` - L'utilisateur tape
- `typing:stop` - L'utilisateur arrête de taper
