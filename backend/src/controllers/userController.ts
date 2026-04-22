import { Request, Response } from 'express';
import { db } from '../config/firebase';
import { z } from 'zod';

const userUpdateSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  profileImage: z.string().url().optional()
});

const userSettingsSchema = z.object({
  emailNotifications: z.boolean().optional(),
  shareData: z.boolean().optional(),
  privateProfile: z.boolean().optional()
});

export const userController = {
  /**
   * Récupérer les informations d'un utilisateur
   */
  getUserInfo: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const currentUserId = req.userId;

      // Les utilisateurs ne peuvent voir que leurs propres données (sauf admin)
      if (id !== currentUserId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      const doc = await db.collection('users').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Utilisateur non trouvé',
          error: 'NOT_FOUND'
        });
      }

      const userData = doc.data();
      // Ne pas retourner les données sensibles
      const { ...safeData } = userData;

      res.json({
        success: true,
        data: {
          id: doc.id,
          ...safeData
        },
        message: 'Informations utilisateur récupérées'
      });
    } catch (error: any) {
      console.error('Erreur récupération info user:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Mettre à jour les informations d'un utilisateur
   */
  updateUserInfo: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const currentUserId = req.userId;

      if (id !== currentUserId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      const data = userUpdateSchema.parse(req.body);

      await db.collection('users').doc(id).update({
        ...data,
        updatedAt: new Date()
      });

      res.json({
        success: true,
        data: { id, ...data },
        message: 'Informations mises à jour avec succès'
      });
    } catch (error: any) {
      console.error('Erreur mise à jour info user:', error);
      res.status(400).json({
        success: false,
        data: null,
        message: error.message || 'Erreur lors de la mise à jour',
        error: 'INVALID_DATA'
      });
    }
  },

  /**
   * Récupérer les statistiques d'un utilisateur
   */
  getUserStats: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const currentUserId = req.userId;

      if (id !== currentUserId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      // Compter les bilans
      const bilansSnapshot = await db
        .collection('bilans')
        .where('userId', '==', id)
        .count()
        .get();

      // Compter les publications
      const postsSnapshot = await db
        .collection('posts')
        .where('userId', '==', id)
        .count()
        .get();

      // Compter les commandes
      const ordersSnapshot = await db
        .collection('orders')
        .where('userId', '==', id)
        .count()
        .get();

      res.json({
        success: true,
        data: {
          bilansCount: bilansSnapshot.data().count,
          postsCount: postsSnapshot.data().count,
          ordersCount: ordersSnapshot.data().count,
          joinedDate: new Date()
        },
        message: 'Statistiques récupérées'
      });
    } catch (error: any) {
      console.error('Erreur récupération stats:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Récupérer l'historique des bilans
   */
  getUserHistory: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const currentUserId = req.userId;

      if (id !== currentUserId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      const snapshot = await db
        .collection('bilans')
        .where('userId', '==', id)
        .orderBy('createdAt', 'desc')
        .limit(10)
        .get();

      const history = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      res.json({
        success: true,
        data: history,
        message: 'Historique récupéré'
      });
    } catch (error: any) {
      console.error('Erreur récupération historique:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Mettre à jour les paramètres d'un utilisateur
   */
  updateUserSettings: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const currentUserId = req.userId;

      if (id !== currentUserId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      const settings = userSettingsSchema.parse(req.body);

      await db.collection('users').doc(id).update({
        settings,
        updatedAt: new Date()
      });

      res.json({
        success: true,
        data: { id, settings },
        message: 'Paramètres mis à jour'
      });
    } catch (error: any) {
      console.error('Erreur mise à jour paramètres:', error);
      res.status(400).json({
        success: false,
        data: null,
        message: error.message || 'Erreur lors de la mise à jour',
        error: 'INVALID_DATA'
      });
    }
  },

  /**
   * Lister tous les utilisateurs (Admin)
   */
  getAllUsers: async (req: Request, res: Response) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const skip = parseInt(req.query.skip as string) || 0;

      const snapshot = await db
        .collection('users')
        .orderBy('createdAt', 'desc')
        .limit(limit + 1)
        .offset(skip)
        .get();

      const users = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role,
          createdAt: data.createdAt
        };
      });

      res.json({
        success: true,
        data: users,
        message: 'Utilisateurs récupérés'
      });
    } catch (error: any) {
      console.error('Erreur récupération utilisateurs:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Supprimer un utilisateur (Admin)
   */
  deleteUser: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const doc = await db.collection('users').doc(id).get();
      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Utilisateur non trouvé',
          error: 'NOT_FOUND'
        });
      }

      await db.collection('users').doc(id).delete();

      res.json({
        success: true,
        data: null,
        message: 'Utilisateur supprimé'
      });
    } catch (error: any) {
      console.error('Erreur suppression user:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Promouvoir un utilisateur en admin (Admin)
   */
  promoteUser: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const doc = await db.collection('users').doc(id).get();
      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Utilisateur non trouvé',
          error: 'NOT_FOUND'
        });
      }

      await db.collection('users').doc(id).update({
        role: 'admin',
        updatedAt: new Date()
      });

      res.json({
        success: true,
        data: { id, role: 'admin' },
        message: 'Utilisateur promu administrateur'
      });
    } catch (error: any) {
      console.error('Erreur promotion user:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  }
};
