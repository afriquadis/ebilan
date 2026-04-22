#!/usr/bin/env node

/**
 * Script d'initialisation Firestore
 * Crée les collections et les documents de démarrage
 * Usage: node backend/scripts/init-firestore.js
 */

const admin = require('firebase-admin');
const dotenv = require('dotenv');
const path = require('path');

// Charger les variables d'environnement
dotenv.config({ path: path.join(__dirname, '../.env') });

// Initialiser Firebase Admin
const serviceAccount = {
  type: 'service_account',
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
  client_id: process.env.FIREBASE_CLIENT_ID,
  auth_uri: 'https://accounts.google.com/o/oauth2/auth',
  token_uri: 'https://oauth2.googleapis.com/token',
  auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: process.env.FIREBASE_PROJECT_ID,
});

const db = admin.firestore();

async function initializeCollections() {
  console.log('🚀 Initialisation Firestore...\n');

  try {
    // 1. Créer la collection 'users' avec un document exemple
    console.log('📝 Création collection: users...');
    const usersRef = db.collection('users');
    await usersRef.doc('example-user-id').set({
      email: 'demo@example.com',
      firstName: 'Demo',
      lastName: 'User',
      role: 'user',
      settings: {
        emailNotifications: true,
        shareData: false,
        privateProfile: false
      },
      createdAt: new Date(),
      updatedAt: new Date()
    }).catch(() => console.log('   ✓ Collection existe déjà'));

    // 2. Créer la collection 'bilans'
    console.log('📝 Création collection: bilans...');
    const bilansRef = db.collection('bilans');
    await bilansRef.doc('example-bilan-id').set({
      userId: 'example-user-id',
      age: 30,
      gender: 'M',
      symptoms: {
        general: [],
        respiratory: [],
        digestive: [],
        cardiovascular: [],
        neurological: [],
        musculoskeletal: [],
        dermatological: [],
        endocrine: [],
        psychological: []
      },
      riskLevel: 'low',
      recommendations: [
        'Buvez plus d\'eau',
        'Faites de l\'exercice régulièrement'
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    }).catch(() => console.log('   ✓ Collection existe déjà'));

    // 3. Créer la collection 'products'
    console.log('📝 Création collection: products...');
    const productsRef = db.collection('products');
    
    const sampleProducts = [
      {
        name: 'Vitamine C Effervescente',
        description: 'Complément alimentaire riche en vitamine C',
        category: 'vitamines',
        price: 12.99,
        stock: 50,
        imageUrl: 'https://via.placeholder.com/300',
        rating: 4.5,
        reviews: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Oméga 3 Plus',
        description: 'Acides gras essentiels pour la santé cardiovasculaire',
        category: 'supplements',
        price: 18.99,
        stock: 30,
        imageUrl: 'https://via.placeholder.com/300',
        rating: 4.8,
        reviews: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Magnésium Marin',
        description: 'Détente musculaire et anti-stress',
        category: 'mineraux',
        price: 15.99,
        stock: 45,
        imageUrl: 'https://via.placeholder.com/300',
        rating: 4.3,
        reviews: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    for (const product of sampleProducts) {
      await productsRef.add(product);
    }
    console.log('   ✓ Collection créée avec 3 produits');

    // 4. Créer la collection 'posts'
    console.log('📝 Création collection: posts...');
    const postsRef = db.collection('posts');
    await postsRef.doc('example-post-id').set({
      userId: 'example-user-id',
      userName: 'Demo User',
      title: 'Mon expérience avec E-BILAN',
      content: 'J\'ai vraiment apprécié utiliser E-BILAN. C\'est facile et les recommandations sont utiles!',
      category: 'testimonial',
      likes: [],
      comments: [
        {
          id: 'comment-1',
          userId: 'other-user-id',
          userName: 'Other User',
          content: 'Merci pour ce partage!',
          createdAt: new Date()
        }
      ],
      flags: [],
      createdAt: new Date(),
      updatedAt: new Date()
    }).catch(() => console.log('   ✓ Collection existe déjà'));

    console.log('\n✅ Firestore initialisé avec succès!\n');
    console.log('Collections créées:');
    console.log('  ✓ users (1 document exemple)');
    console.log('  ✓ bilans (1 document exemple)');
    console.log('  ✓ products (3 produits)');
    console.log('  ✓ posts (1 post exemple)');
    console.log('\n🎉 Prêt à lancer l\'application!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
}

initializeCollections();
