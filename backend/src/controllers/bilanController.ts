import { Request, Response } from 'express';
import { db } from '../config/firebase';
import { BilanData } from '@shared/types';
import { z } from 'zod';

const bilanSchema = z.object({
  age: z.number().min(0).max(150),
  gender: z.enum(['male', 'female', 'other']),
  height: z.number().optional(),
  weight: z.number().optional(),
  symptoms: z.object({
    cardiovascular: z.array(z.string()),
    respiratory: z.array(z.string()),
    digestive: z.array(z.string()),
    urinary: z.array(z.string()),
    nervous: z.array(z.string()),
    immune: z.array(z.string()),
    hormonal: z.array(z.string()),
    emotional: z.array(z.string()),
    general: z.array(z.string())
  })
});

/**
 * Calculer le niveau de risque basé sur les symptômes
 */
const calculateRiskLevel = (symptoms: any) => {
  const totalSymptoms = Object.values(symptoms).reduce((sum: number, arr: any) => sum + arr.length, 0);
  const affectedSystems = Object.keys(symptoms).filter(key => (symptoms[key] as any[]).length > 0);

  let level = 'low';
  if (totalSymptoms > 5 || affectedSystems.length > 3) {
    level = 'moderate';
  }
  if (totalSymptoms > 10 || affectedSystems.length > 5) {
    level = 'high';
  }

  return {
    level,
    affectedSystems,
    description: `Bilan: ${affectedSystems.length} système(s) affecté(s), ${totalSymptoms} symptôme(s) détecté(s)`,
    alerts: level === 'high' ? ['Consultation médicale recommandée'] : []
  };
};

export const bilanController = {
  /**
   * Créer un nouveau bilan
   */
  createBilan: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const userId = req.userId;
      const data = bilanSchema.parse(req.body);

      const riskAssessment = calculateRiskLevel(data.symptoms);

      const bilanRef = await db.collection('bilans').add({
        userId,
        age: data.age,
        gender: data.gender,
        height: data.height,
        weight: data.weight,
        symptoms: data.symptoms,
        riskAssessment,
        recommendations: [
          'Consulter un professionnel de santé pour une évaluation complète',
          'Maintenir un mode de vie sain et équilibré',
          'Effectuer un suivi régulier de votre santé'
        ],
        productRecommendations: [],
        createdAt: new Date(),
        updatedAt: new Date()
      });

      res.status(201).json({
        success: true,
        data: {
          id: bilanRef.id,
          userId,
          ...data,
          riskAssessment,
          createdAt: new Date()
        },
        message: 'Bilan créé avec succès'
      });
    } catch (error: any) {
      console.error('Erreur création bilan:', error);
      res.status(400).json({
        success: false,
        data: null,
        message: error.message || 'Erreur lors de la création du bilan',
        error: 'INVALID_DATA'
      });
    }
  },

  /**
   * Récupérer tous les bilans de l'utilisateur
   */
  getUserBilans: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const userId = req.userId;
      const limit = parseInt(req.query.limit as string) || 20;
      const skip = parseInt(req.query.skip as string) || 0;

      const snapshot = await db
        .collection('bilans')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .limit(limit + 1)
        .offset(skip)
        .get();

      const bilans = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      res.json({
        success: true,
        data: bilans,
        message: 'Bilans récupérés avec succès'
      });
    } catch (error: any) {
      console.error('Erreur récupération bilans:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Récupérer un bilan spécifique
   */
  getBilanById: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('bilans').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Bilan non trouvé',
          error: 'NOT_FOUND'
        });
      }

      const data = doc.data();

      // Vérifier que c'est le bilan de l'utilisateur
      if (data?.userId !== userId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé à ce bilan',
          error: 'FORBIDDEN'
        });
      }

      res.json({
        success: true,
        data: {
          id: doc.id,
          ...data
        },
        message: 'Bilan récupéré avec succès'
      });
    } catch (error: any) {
      console.error('Erreur récupération bilan:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Mettre à jour un bilan
   */
  updateBilan: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('bilans').doc(id).get();
      if (!doc.exists || doc.data()?.userId !== userId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      await db.collection('bilans').doc(id).update({
        ...req.body,
        updatedAt: new Date()
      });

      res.json({
        success: true,
        data: { id, ...req.body },
        message: 'Bilan mis à jour avec succès'
      });
    } catch (error: any) {
      console.error('Erreur mise à jour bilan:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Supprimer un bilan
   */
  deleteBilan: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('bilans').doc(id).get();
      if (!doc.exists || doc.data()?.userId !== userId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      await db.collection('bilans').doc(id).delete();

      res.json({
        success: true,
        data: null,
        message: 'Bilan supprimé avec succès'
      });
    } catch (error: any) {
      console.error('Erreur suppression bilan:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Télécharger le rapport PDF
   */
  downloadPDF: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('bilans').doc(id).get();
      if (!doc.exists || doc.data()?.userId !== userId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      // TODO: Générer PDF et retourner le fichier
      res.json({
        success: true,
        data: {
          message: 'Généré par html2pdf côté frontend'
        }
      });
    } catch (error: any) {
      console.error('Erreur téléchargement PDF:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  }
};
