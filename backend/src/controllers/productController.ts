import { Request, Response } from 'express';
import { db } from '../config/firebase';
import { z } from 'zod';

const productSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000),
  price: z.number().positive(),
  benefits: z.array(z.string()),
  category: z.string(),
  stock: z.number().nonnegative(),
  image: z.string().url().optional()
});

export const productController = {
  /**
   * Récupérer la liste des produits
   */
  getProducts: async (req: Request, res: Response) => {
    try {
      const category = req.query.category as string;
      const limit = parseInt(req.query.limit as string) || 20;
      const skip = parseInt(req.query.skip as string) || 0;

      let query = db.collection('products').where('stock', '>', 0);

      if (category) {
        query = query.where('category', '==', category);
      }

      const snapshot = await query
        .orderBy('createdAt', 'desc')
        .limit(limit + 1)
        .offset(skip)
        .get();

      const products = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      res.json({
        success: true,
        data: products,
        message: 'Produits récupérés avec succès'
      });
    } catch (error: any) {
      console.error('Erreur récupération produits:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Récupérer un produit spécifique
   */
  getProductById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const doc = await db.collection('products').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Produit non trouvé',
          error: 'NOT_FOUND'
        });
      }

      res.json({
        success: true,
        data: {
          id: doc.id,
          ...doc.data()
        },
        message: 'Produit récupéré avec succès'
      });
    } catch (error: any) {
      console.error('Erreur récupération produit:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Créer un nouveau produit (Admin)
   */
  createProduct: async (req: Request, res: Response) => {
    try {
      const data = productSchema.parse(req.body);

      const productRef = await db.collection('products').add({
        ...data,
        rating: 0,
        reviews: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      });

      res.status(201).json({
        success: true,
        data: {
          id: productRef.id,
          ...data,
          rating: 0,
          reviews: 0
        },
        message: 'Produit créé avec succès'
      });
    } catch (error: any) {
      console.error('Erreur création produit:', error);
      res.status(400).json({
        success: false,
        data: null,
        message: error.message || 'Erreur lors de la création du produit',
        error: 'INVALID_DATA'
      });
    }
  },

  /**
   * Mettre à jour un produit (Admin)
   */
  updateProduct: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const doc = await db.collection('products').doc(id).get();
      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Produit non trouvé',
          error: 'NOT_FOUND'
        });
      }

      await db.collection('products').doc(id).update({
        ...req.body,
        updatedAt: new Date()
      });

      res.json({
        success: true,
        data: { id, ...req.body },
        message: 'Produit mis à jour avec succès'
      });
    } catch (error: any) {
      console.error('Erreur mise à jour produit:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Supprimer un produit (Admin)
   */
  deleteProduct: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const doc = await db.collection('products').doc(id).get();
      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Produit non trouvé',
          error: 'NOT_FOUND'
        });
      }

      await db.collection('products').doc(id).delete();

      res.json({
        success: true,
        data: null,
        message: 'Produit supprimé avec succès'
      });
    } catch (error: any) {
      console.error('Erreur suppression produit:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Uploader une image de produit (Admin)
   */
  uploadImage: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      // TODO: Implémenter l'upload d'image sur Firebase Storage
      
      res.json({
        success: true,
        data: {
          message: 'Upload image non implémenté'
        },
        message: 'TODO: Implémenter l\'upload d\'image'
      });
    } catch (error: any) {
      console.error('Erreur upload image:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  }
};
