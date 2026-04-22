import { Request, Response } from 'express';
import { db } from '../config/firebase';
import { z } from 'zod';

const postSchema = z.object({
  title: z.string().min(5).max(200),
  content: z.string().min(10).max(5000),
  category: z.enum(['general', 'tipsconseil', 'questions', 'testimonial']).optional()
});

const commentSchema = z.object({
  content: z.string().min(1).max(1000)
});

export const communityController = {
  /**
   * Récupérer les publications (flux public)
   */
  getPosts: async (req: Request, res: Response) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const skip = parseInt(req.query.skip as string) || 0;
      const category = req.query.category as string | undefined;

      let query: any = db.collection('posts');

      if (category) {
        query = query.where('category', '==', category);
      }

      const snapshot = await query
        .orderBy('createdAt', 'desc')
        .limit(limit + 1)
        .offset(skip)
        .get();

      const posts = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title,
          content: data.content,
          category: data.category,
          userId: data.userId,
          userName: data.userName,
          likes: data.likes?.length || 0,
          commentCount: data.comments?.length || 0,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt
        };
      });

      res.json({
        success: true,
        data: posts,
        message: 'Publications récupérées'
      });
    } catch (error: any) {
      console.error('Erreur récupération posts:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Récupérer une publication spécifique
   */
  getPostById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      const data = doc.data();
      res.json({
        success: true,
        data: {
          id: doc.id,
          ...data,
          likes: data?.likes?.length || 0
        },
        message: 'Publication récupérée'
      });
    } catch (error: any) {
      console.error('Erreur récupération post:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Créer une nouvelle publication
   */
  createPost: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const data = postSchema.parse(req.body);
      const userId = req.userId;

      // Récupérer le nom de l'utilisateur
      const userDoc = await db.collection('users').doc(userId!).get();
      const userName = userDoc.data()?.firstName || 'Utilisateur';

      const newPost = {
        ...data,
        userId,
        userName,
        likes: [],
        comments: [],
        flags: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const docRef = await db.collection('posts').add(newPost);

      res.status(201).json({
        success: true,
        data: {
          id: docRef.id,
          ...newPost
        },
        message: 'Publication créée'
      });
    } catch (error: any) {
      console.error('Erreur création post:', error);
      res.status(400).json({
        success: false,
        data: null,
        message: error.message || 'Erreur lors de la création',
        error: 'INVALID_DATA'
      });
    }
  },

  /**
   * Mettre à jour une publication
   */
  updatePost: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      if (doc.data()?.userId !== userId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      const data = postSchema.partial().parse(req.body);

      await db.collection('posts').doc(id).update({
        ...data,
        updatedAt: new Date()
      });

      res.json({
        success: true,
        data: { id, ...data },
        message: 'Publication mise à jour'
      });
    } catch (error: any) {
      console.error('Erreur mise à jour post:', error);
      res.status(400).json({
        success: false,
        data: null,
        message: error.message || 'Erreur lors de la mise à jour',
        error: 'INVALID_DATA'
      });
    }
  },

  /**
   * Supprimer une publication
   */
  deletePost: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      if (doc.data()?.userId !== userId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      await db.collection('posts').doc(id).delete();

      res.json({
        success: true,
        data: null,
        message: 'Publication supprimée'
      });
    } catch (error: any) {
      console.error('Erreur suppression post:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Aimer une publication
   */
  likePost: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      const likes = doc.data()?.likes || [];
      const isLiked = likes.includes(userId);

      if (isLiked) {
        // Retirer le like
        await db.collection('posts').doc(id).update({
          likes: likes.filter((uid: string) => uid !== userId)
        });
      } else {
        // Ajouter le like
        await db.collection('posts').doc(id).update({
          likes: [...likes, userId]
        });
      }

      res.json({
        success: true,
        data: { id, liked: !isLiked },
        message: isLiked ? 'Like retiré' : 'Publication aimée'
      });
    } catch (error: any) {
      console.error('Erreur like:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Retirer un like d'une publication
   */
  unlikePost: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      const likes = doc.data()?.likes || [];
      const isLiked = likes.includes(userId);

      if (!isLiked) {
        return res.status(400).json({
          success: false,
          data: null,
          message: 'Vous n\'avez pas aimé cette publication',
          error: 'NOT_LIKED'
        });
      }

      // Retirer le like
      await db.collection('posts').doc(id).update({
        likes: likes.filter((uid: string) => uid !== userId)
      });

      res.json({
        success: true,
        data: { id, liked: false },
        message: 'Like retiré'
      });
    } catch (error: any) {
      console.error('Erreur unlike:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Ajouter un commentaire
   */
  addComment: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.userId;

      const commentData = commentSchema.parse(req.body);

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      // Récupérer le nom de l'utilisateur
      const userDoc = await db.collection('users').doc(userId!).get();
      const userName = userDoc.data()?.firstName || 'Utilisateur';

      const comment = {
        id: Math.random().toString(36).substr(2, 9),
        userId,
        userName,
        content: commentData.content,
        createdAt: new Date()
      };

      const comments = doc.data()?.comments || [];

      await db.collection('posts').doc(id).update({
        comments: [...comments, comment]
      });

      res.status(201).json({
        success: true,
        data: comment,
        message: 'Commentaire ajouté'
      });
    } catch (error: any) {
      console.error('Erreur ajout commentaire:', error);
      res.status(400).json({
        success: false,
        data: null,
        message: error.message || 'Erreur lors de l\'ajout',
        error: 'INVALID_DATA'
      });
    }
  },

  /**
   * Supprimer un commentaire
   */
  deleteComment: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id, commentId } = req.params;
      const userId = req.userId;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      const comments = doc.data()?.comments || [];
      const comment = comments.find((c: any) => c.id === commentId);

      if (!comment) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Commentaire non trouvé',
          error: 'NOT_FOUND'
        });
      }

      if (comment.userId !== userId) {
        return res.status(403).json({
          success: false,
          data: null,
          message: 'Accès refusé',
          error: 'FORBIDDEN'
        });
      }

      await db.collection('posts').doc(id).update({
        comments: comments.filter((c: any) => c.id !== commentId)
      });

      res.json({
        success: true,
        data: null,
        message: 'Commentaire supprimé'
      });
    } catch (error: any) {
      console.error('Erreur suppression commentaire:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Récupérer tous les commentaires d'une publication
   */
  getComments: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      const comments = doc.data()?.comments || [];

      res.json({
        success: true,
        data: comments,
        message: 'Commentaires récupérés'
      });
    } catch (error: any) {
      console.error('Erreur récupération commentaires:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Signaler une publication (modération)
   */
  flagPost: async (req: Request & { userId?: string }, res: Response) => {
    try {
      const { id } = req.params;
      const { reason } = req.body;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      const flag = {
        id: Math.random().toString(36).substr(2, 9),
        reason,
        flaggedBy: req.userId,
        flaggedAt: new Date()
      };

      const flags = doc.data()?.flags || [];

      await db.collection('posts').doc(id).update({
        flags: [...flags, flag]
      });

      res.json({
        success: true,
        data: flag,
        message: 'Publication signalée'
      });
    } catch (error: any) {
      console.error('Erreur signalement:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  },

  /**
   * Retirer un signalement (modération)
   */
  unflagPost: async (req: Request, res: Response) => {
    try {
      const { id, flagId } = req.params;

      const doc = await db.collection('posts').doc(id).get();

      if (!doc.exists) {
        return res.status(404).json({
          success: false,
          data: null,
          message: 'Publication non trouvée',
          error: 'NOT_FOUND'
        });
      }

      const flags = doc.data()?.flags || [];

      await db.collection('posts').doc(id).update({
        flags: flags.filter((f: any) => f.id !== flagId)
      });

      res.json({
        success: true,
        data: null,
        message: 'Signalement retiré'
      });
    } catch (error: any) {
      console.error('Erreur retrait signalement:', error);
      res.status(500).json({
        success: false,
        data: null,
        message: 'Erreur serveur',
        error: 'SERVER_ERROR'
      });
    }
  }
};
