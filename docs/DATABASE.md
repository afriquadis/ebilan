# Schéma de Base de Données

## Collections Firestore

### Utilisateurs
```
users/
  ├── id: string (Firebase UID)
  ├── email: string
  ├── firstName: string
  ├── lastName: string
  ├── role: "user" | "admin" | "moderator"
  ├── profileImage: string (optionnel)
  ├── phone: string (optionnel)
  ├── createdAt: timestamp
  ├── updatedAt: timestamp
  └── settings: {
      emailNotifications: boolean,
      shareData: boolean,
      privateProfile: boolean
    }
```

### Bilans
```
bilans/
  ├── id: string
  ├── userId: string (référence)
  ├── age: number
  ├── gender: "male" | "female" | "other"
  ├── height: number (optionnel, cm)
  ├── weight: number (optionnel, kg)
  ├── symptoms: {
      cardiovascular: string[],
      respiratory: string[],
      digestive: string[],
      urinary: string[],
      nervous: string[],
      immune: string[],
      hormonal: string[],
      emotional: string[],
      general: string[]
    }
  ├── riskAssessment: {
      level: "low" | "moderate" | "high",
      affectedSystems: string[],
      description: string,
      alerts: string[]
    }
  ├── recommendations: string[]
  ├── productRecommendations: string[] (IDs des produits)
  ├── createdAt: timestamp
  └── updatedAt: timestamp
```

### Produits
```
products/
  ├── id: string
  ├── name: string
  ├── description: string
  ├── price: number
  ├── image: string (URL)
  ├── benefits: string[]
  ├── category: string
  ├── stock: number
  ├── rating: number
  ├── reviews: number
  ├── createdAt: timestamp
  └── updatedAt: timestamp
```

### Posts (Communauté)
```
posts/
  ├── id: string
  ├── userId: string (référence)
  ├── userName: string
  ├── userImage: string (optionnel)
  ├── content: string
  ├── type: "text" | "image" | "video" | "testimonial"
  ├── media: string[] (URLs)
  ├── likes: number
  ├── likedBy: string[] (IDs utilisateurs)
  ├── comments: {
      id: string,
      userId: string,
      userName: string,
      content: string,
      createdAt: timestamp
    }[]
  ├── createdAt: timestamp
  ├── updatedAt: timestamp
  └── moderation: {
      flagged: boolean,
      reason: string (optionnel)
    }
```

### Commandes
```
orders/
  ├── id: string
  ├── userId: string (référence)
  ├── items: {
      productId: string,
      quantity: number,
      price: number
    }[]
  ├── totalPrice: number
  ├── status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  ├── shippingAddress: {
      street: string,
      city: string,
      postalCode: string,
      country: string
    }
  ├── createdAt: timestamp
  ├── updatedAt: timestamp
  └── deliveredAt: timestamp (optionnel)
```

### Ordonnances
```
prescriptions/
  ├── id: string
  ├── userId: string (référence)
  ├── bilanId: string (référence)
  ├── medications: string[]
  ├── recommendations: string[]
  ├── createdAt: timestamp
  └── validUntil: timestamp
```

### Messages (Support Chat)
```
messages/
  ├── id: string
  ├── conversationId: string
  ├── userId: string
  ├── supportAgentId: string (optionnel)
  ├── content: string
  ├── type: "text" | "image" | "file"
  ├── attachments: string[] (optionnel, URLs)
  ├── read: boolean
  ├── createdAt: timestamp
  └── updatedAt: timestamp
```

## Index

### Utilisateurs
- Email (unique)

### Bilans
- userId + createdAt (pour les bilans de l'utilisateur)
- userId + riskAssessment.level

### Produits
- category
- price

### Posts
- userId + createdAt
- type
- createdAt (flux global)

### Commandes
- userId + createdAt
- status

### Messages
- conversationId + createdAt
- userId + read
